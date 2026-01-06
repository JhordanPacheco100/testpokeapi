interface Props {
  onSearch: (value: string) => void
}

const SearchBar = ({ onSearch }: Props) => {
  return (
    <div className="container mt-4">
      <input
        type="search"
        className="form-control form-control-lg"
        placeholder="Buscar Pokémon por nombre..."
        aria-label="Buscar Pokémon"
        onChange={e => onSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
