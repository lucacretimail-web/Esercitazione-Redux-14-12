import { configureStore } from '@reduxjs/toolkit'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import jobsReducer, { fetchJobs } from './jobsSlice.js'

// Test della ricerca: store vero, fetch finta
describe('jobsSlice', () => {
  const job = { _id: 'a1', title: 'Frontend Developer', company_name: 'Acme' }
  const okResponse = { ok: true, json: async () => ({ data: [job] }) }
  let store
  let fetchSpy

  beforeEach(() => {
    store = configureStore({ reducer: { jobs: jobsReducer } })
    fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(okResponse)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  test('segna il caricamento finché la fetch non risponde', async () => {
    const search = store.dispatch(fetchJobs('developer'))
    expect(store.getState().jobs.isLoading).toBe(true)
    await search
    expect(store.getState().jobs.isLoading).toBe(false)
  })

  test('cerca il testo scritto e salva i risultati', async () => {
    await store.dispatch(fetchJobs('web & app'))
    const url = fetchSpy.mock.calls[0][0]
    expect(url.searchParams.get('search')).toBe('web & app')
    expect(url.searchParams.get('limit')).toBe('20')
    expect(store.getState().jobs).toEqual({ list: [job], isLoading: false, error: null })
  })

  test('salva il messaggio se la risposta è un errore HTTP', async () => {
    fetchSpy.mockResolvedValue({ ok: false, status: 500 })
    await store.dispatch(fetchJobs('developer'))
    expect(store.getState().jobs).toEqual({ list: [], isLoading: false, error: 'Errore 500' })
  })

  test('una ricerca nuova toglie l’errore di quella prima', async () => {
    fetchSpy.mockRejectedValueOnce(new Error('rete assente'))
    await store.dispatch(fetchJobs('developer'))
    expect(store.getState().jobs.error).toBe('rete assente')
    await store.dispatch(fetchJobs('developer'))
    expect(store.getState().jobs).toEqual({ list: [job], isLoading: false, error: null })
  })
})
