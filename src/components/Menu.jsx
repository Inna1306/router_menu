import { NavLink } from 'react-router-dom'

export default function Menu() {
  const linkClass = ({ isActive }) =>
    isActive ? 'menu__item menu__item-active' : 'menu__item'

  return (
    <nav className="menu">
      <NavLink to="/" className={linkClass} end>
        Главная
      </NavLink>
      <NavLink to="/drift" className={linkClass}>
        Дрифт-такси
      </NavLink>
      <NavLink to="/timeattack" className={linkClass}>
        Time Attack
      </NavLink>
      <NavLink to="/forza" className={linkClass}>
        Forza Karting
      </NavLink>
    </nav>
  )
}
