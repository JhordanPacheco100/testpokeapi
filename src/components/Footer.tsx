const Footer = () => {
  return (
    <footer className="bg-dark text-light py-3">
      <div className="container text-center">
        <small>
          © {new Date().getFullYear()} PokéAPI App · Desarrollado por Jhordan Misael Pat Pacheco
        </small>
      </div>
    </footer>
  )
}

export default Footer
