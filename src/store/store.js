import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice.js'

// Store: una sola fetta, i preferiti
export const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
  },
})
