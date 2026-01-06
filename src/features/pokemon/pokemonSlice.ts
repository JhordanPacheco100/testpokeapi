import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Pokemon, PokemonApiResponse } from '../../types/pokemon'
import { fetchPokemons, fetchAllPokemons } from './pokemonService'

interface PokemonState {
  list: Pokemon[]
  loading: boolean
  page: number
  pageSize: number
  total: number
  cache: Record<string, Pokemon[]>
}

const initialState: PokemonState = {
  list: [],
  loading: false,
  page: 1,
  pageSize: 6,
  total: 0,
  cache: {}
}

export const getPokemons = createAsyncThunk<
  PokemonApiResponse,
  { page: number; pageSize: number },
  { state: { pokemon: PokemonState } }
>(
  'pokemon/getPokemons',
  async ({ page, pageSize }, { getState }) => {
    const cacheKey = `${page}-${pageSize}`
    const { cache } = getState().pokemon

    if (cache[cacheKey]) {
      return {
        results: cache[cacheKey],
        count: getState().pokemon.total
      } as PokemonApiResponse
    }

    const offset = (page - 1) * pageSize
    return fetchPokemons(pageSize, offset)
  }
)

export const searchPokemons = createAsyncThunk<Pokemon[], string>(
  'pokemon/searchPokemons',
  async query => {
    const response = await fetchAllPokemons()
    return response.results.filter(p =>
      p.name.includes(query.toLowerCase())
    )
  }
)

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload
      state.page = 1
    }
  },
  extraReducers: builder => {
    builder
      .addCase(getPokemons.pending, state => {
        state.loading = true
      })
      .addCase(getPokemons.fulfilled, (state, action) => {
        const key = `${state.page}-${state.pageSize}`
        state.cache[key] = action.payload.results
        state.list = action.payload.results
        state.total = action.payload.count
        state.loading = false
      })
      .addCase(searchPokemons.pending, state => {
        state.loading = true
      })
      .addCase(searchPokemons.fulfilled, (state, action) => {
        state.list = action.payload
        state.loading = false
      })
  }
})

export const { setPage, setPageSize } = pokemonSlice.actions
export default pokemonSlice.reducer