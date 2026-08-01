import { Link, useLocation } from 'react-router-dom'

export function NotFound() {
  const location = useLocation()
  return (
    <main className="center-page not-found">
      <strong>404</strong>
      <h1>Página não encontrada</h1>
      <p>A rota <code>{location.pathname}</code> não existe neste projeto.</p>
      <Link className="button primary" to="/home" replace>Voltar ao início</Link>
    </main>
  )
}
