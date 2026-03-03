import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Главная</Link>
      <Link to="/favorites">Избранное</Link>
    </nav>
  )
}

export default Navbar