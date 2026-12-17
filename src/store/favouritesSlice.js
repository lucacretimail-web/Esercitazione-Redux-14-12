import { createSlice } from '@reduxjs/toolkit'

// Slice dei preferiti: in list vanno i lavori interi, così la pagina dei preferiti non rifà la fetch
const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: { list: [] },
  reducers: {
    addFavourite: (state, action) => {
      if (!state.list.some((job) => job._id === action.payload._id)) {
        state.list.push(action.payload)
      }
    },
    removeFavourite: (state, action) => {
      state.list = state.list.filter((job) => job._id !== action.payload)
    },
  },
})

export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer
