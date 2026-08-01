import { NavLink, Outlet, useLocation } from 'react-router-dom'

export function Layout() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <header className="header">
        <NavLink className="brand" to="/home"><span>R</span> RouterLab</NavLink>
        <nav>
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/home2">Exemplos</NavLink>
        </nav>
        <span className="current-route">{location.pathname}</span>
      </header>
      <Outlet />
      <footer><span>RouterLab</span><p>Feito com React, Vite e React Router.</p></footer>
    </div>
  )
}
