interface Props {
  name: string
  url: string
}

const PokemonCard = ({ name, url }: Props) => {
  // Extraer el ID desde la URL
  const id = url.split('/').filter(Boolean).pop()

  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

  return (
    <div className="col">
      <div className="card h-100 shadow-sm text-center">
        <img
          src={imageUrl}
          className="card-img-top p-3"
          alt={name}
          style={{ height: '180px', objectFit: 'contain' }}
        />
        <div className="card-body">
          <h5 className="card-title text-capitalize">{name}</h5>
        </div>
      </div>
    </div>
  )
}

export default PokemonCard