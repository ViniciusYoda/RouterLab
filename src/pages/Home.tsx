import { Link, useLocation } from 'react-router-dom'

const features = [
  { id: 'rotas', icon: '↗', title: 'Rotas declarativas', text: 'Cada URL renderiza um componente específico sem recarregar a página.' },
  { id: 'parametros', icon: '{ }', title: 'Parâmetros dinâmicos', text: 'Crie páginas flexíveis com valores capturados diretamente do endereço.' },
  { id: 'navegacao', icon: '⌘', title: 'Navegação inteligente', text: 'Use links ativos, histórico e redirecionamentos programáticos.' },
]

export function Home() {
  const location = useLocation()

  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">React Router Playground</span>
          <h1>Navegação moderna, simples e rápida.</h1>
          <p className="hero-copy">
            Este projeto demonstra recursos reais do React Router em uma interface
            pequena, responsiva e fácil de explorar.
          </p>
          <div className="actions">
            <Link className="button primary" to="/home2?categoria=todos">
              Explorar exemplos <span>→</span>
            </Link>
            <a className="button secondary" href="#recursos">Ver recursos</a>
          </div>
        </div>
        <div className="route-preview" aria-label="Exemplo de rota atual">
          <div className="window-dots"><i /><i /><i /></div>
          <span className="code-comment">// rota atual</span>
          <strong>location.pathname</strong>
          <code>{location.pathname}</code>
          <div className="route-line"><span>BrowserRouter</span><b>ativo</b></div>
        </div>
      </section>

      <section id="recursos" className="section">
        <div className="section-heading">
          <div><span className="eyebrow">O que você encontra</span><h2>Recursos em ação</h2></div>
          <p>Clique nos cards para abrir rotas com parâmetros dinâmicos.</p>
        </div>
        <div className="card-grid">
          {features.map((feature) => (
            <Link className="feature-card" to={`/recursos/${feature.id}`} key={feature.id}>
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <span className="card-link">Conhecer recurso →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
