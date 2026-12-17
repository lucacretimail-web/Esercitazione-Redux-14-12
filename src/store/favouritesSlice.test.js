import { describe, expect, test } from 'vitest'
import favouritesReducer, { addFavourite, removeFavourite } from './favouritesSlice.js'

// Test del reducer dei preferiti
describe('favouritesSlice', () => {
  const job = { _id: 'a1', title: 'Frontend Developer', company_name: 'Acme' }

  test('aggiunge un lavoro ai preferiti', () => {
    expect(favouritesReducer({ list: [] }, addFavourite(job))).toEqual({ list: [job] })
  })

  test('non aggiunge due volte lo stesso lavoro', () => {
    expect(favouritesReducer({ list: [job] }, addFavourite(job))).toEqual({ list: [job] })
  })

  test('rimuove un lavoro dai preferiti', () => {
    expect(favouritesReducer({ list: [job] }, removeFavourite('a1'))).toEqual({ list: [] })
  })
})
