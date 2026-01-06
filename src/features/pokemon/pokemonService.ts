import type { Pokemon, PokemonApiResponse } from "../../types/pokemon"

const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export const fetchPokemons = async (limit: number, offset: number): Promise<PokemonApiResponse> => {
  const res = await fetch(`${API_URL}?limit=${limit}&offset=${offset}`)
  if (!res.ok) {
    throw new Error('Error fetching pokemons')
  }
  return res.json()
}

export const fetchPokemonByName = async ( name: string ): Promise<Pokemon> => { 
    const res = await fetch(`${API_URL}/${name.toLowerCase()}`) 
    if (!res.ok) { 
        throw new Error('Pokemon not found') 
    } return res.json() 
}

export const fetchAllPokemons = async (): Promise<PokemonApiResponse> => {
  const res = await fetch(`${API_URL}?limit=1300&offset=0`)
  if (!res.ok) {
    throw new Error('Error fetching all pokemons')
  }
  return res.json()
}
