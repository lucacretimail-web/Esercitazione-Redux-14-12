import { describe, expect, test } from 'vitest'
import favouritesReducer, { addFavourite, removeFavourite } from './favouritesSlice.js'

// Test del reducer dei preferiti
describe('favouritesSlice', () => {
  const job = { _id: 'a1', title: 'Frontend Developer', company_name: 'Acme' }

  test('aggiunge un lavoro ai preferiti', () => {
    expect(favouritesReducer([], addFavourite(job))).toEqual([job])
  })

  test('non aggiunge due volte lo stesso lavoro', () => {
    expect(favouritesReducer([job], addFavourite(job))).toEqual([job])
  })

  test('rimuove un lavoro dai preferiti', () => {
    expect(favouritesReducer([job], removeFavourite('a1'))).toEqual([])
  })
})
