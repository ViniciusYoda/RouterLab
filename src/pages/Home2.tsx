import { useNavigate, useSearchParams } from 'react-router-dom'

const examples = [
  { title: 'NavLink', category: 'navegacao', description: 'Aplica estilos quando um link corresponde à rota atual.' },
  { title: 'useNavigate', category: 'hooks', description: 'Navega pelo código e também permite voltar no histórico.' },
  { title: 'useSearchParams', category: 'hooks', description: 'Lê e atualiza filtros presentes na query string.' },
  { title: 'Rotas dinâmicas', category: 'rotas', description: 'Usa segmentos como :featureId para criar páginas reutilizáveis.' },
  { title: 'Outlet', category: 'rotas', description: 'Renderiza rotas filhas dentro de um layout compartilhado.' },
  { title: 'Página 404', category: 'navegacao', description: 'Captura endereços desconhecidos com uma rota curinga.' },
]

const categories = ['todos', 'rotas', 'navegacao', 'hooks']

export function Home2() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('categoria') ?? 'todos'
  const visibleExamples = selected === 'todos'
    ? examples
    : examples.filter((example) => example.category === selected)

  return (
    <main className="section examples-page">
      <button className="back-button" onClick={() => navigate(-1)}>← Voltar</button>
      <div className="page-heading">
        <span className="eyebrow">Home 2 · exemplos</span>
        <h1>Explore os recursos</h1>
        <p>Os filtros abaixo ficam salvos na URL usando <code>useSearchParams</code>.</p>
      </div>

      <div className="filters" aria-label="Filtrar exemplos">
        {categories.map((category) => (
          <button
            className={selected === category ? 'filter active' : 'filter'}
            key={category}
            onClick={() => setSearchParams({ categoria: category })}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="example-grid">
        {visibleExamples.map((example, index) => (
          <article className="example-card" key={example.title}>
            <span className="example-number">0{index + 1}</span>
            <span className="tag">{example.category}</span>
            <h2>{example.title}</h2>
            <p>{example.description}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
