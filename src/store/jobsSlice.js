import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs'
const RESULTS_LIMIT = 20

// Action creator asincrono: cerca i lavori e manda da solo le azioni pending, fulfilled e rejected
export const fetchJobs = createAsyncThunk('jobs/fetch', async (query) => {
  const url = new URL(API_URL)
  url.searchParams.set('search', query)
  url.searchParams.set('limit', RESULTS_LIMIT)
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Errore ${response.status}`)
  const { data } = await response.json()
  return data
})

// Slice della ricerca: i risultati e i tre stati della fetch
const jobsSlice = createSlice({
  name: 'jobs',
  initialState: { list: [], isLoading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.isLoading = true
        // Senza questa riga l'avviso di una ricerca fallita resterebbe anche dopo una riuscita
        state.error = null
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.isLoading = false
        state.list = action.payload
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default jobsSlice.reducer
