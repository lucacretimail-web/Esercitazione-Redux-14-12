import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice.js'
import jobsReducer from './jobsSlice.js'

// Store: due fette, i preferiti e i risultati della ricerca, ognuna col suo reducer
export const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
    jobs: jobsReducer,
  },
})
