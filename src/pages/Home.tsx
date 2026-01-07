import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getPokemons,
  searchPokemons,
  setPage,
  setPageSize
} from '../features/pokemon/pokemonSlice'
import SearchBar from '../components/SearchBar'
import PokemonCard from '../components/PokemonCard'
import Pagination from '../components/Pagination'
import type { AppDispatch, RootState } from '../app/store'

const Home = () => {
  const dispatch = useDispatch<AppDispatch>()

  const {
    list,
    page,
    pageSize,
    total,
    loading
  } = useSelector((state: RootState) => state.pokemon)

  const [search, setSearch] = useState('')

  //Fetch dinámico con cache y paginación
  useEffect(() => {
    if (search.trim().length > 0) {
      dispatch(searchPokemons(search))
    } else {
      dispatch(getPokemons({ page, pageSize }))
    }
  }, [search, page, pageSize, dispatch])

  const showNoResults =
    !loading && search.trim().length > 0 && list.length === 0

    //se creo una copia del arreglo para evitar problemas con redux
  const ordenarray = [...list].sort(function (a, b) {
    if (a.name > b.name) {
      return 1
    }
    if (a.name < b.name) {
      return -1
    }
    return 0
  })


  return (
    <>
      <SearchBar onSearch={value => setSearch(value)} />

      <div className="container mt-4">
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" role="status" />
            <p className="text-muted mt-3">Cargando Pokémon...</p>
          </div>
        )}

        {showNoResults && (
          <div className="alert alert-warning text-center" role="alert">
            🔍 No se encontraron Pokémon que coincidan con
            <strong> "{search}"</strong>
          </div>
        )}

        {!loading && ordenarray.length > 0 && (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
            {ordenarray.map(pokemon => (
              <PokemonCard
                key={pokemon.name}
                name={pokemon.name}
                url={pokemon.url}
              />
            ))}
          </div>
        )}
      </div>

      {search.trim().length === 0 && total > 0 && (
        <Pagination
          page={page}
          total={total}
          pageSize={pageSize}
          onPageChange={p => dispatch(setPage(p))}
          onPageSizeChange={size => dispatch(setPageSize(size))}
        />
      )}
    </>
  )
}

export default Home