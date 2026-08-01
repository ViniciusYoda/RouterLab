import { Link, useParams } from 'react-router-dom'

const details: Record<string, { title: string; description: string; code: string }> = {
  rotas: { title: 'Rotas declarativas', description: 'A árvore de rotas associa caminhos a componentes React de forma clara.', code: '<Route path="home" element={<Home />} />' },
  parametros: { title: 'Parâmetros dinâmicos', description: 'O hook useParams captura valores variáveis da própria URL.', code: 'const { featureId } = useParams()' },
  navegacao: { title: 'Navegação inteligente', description: 'Link, NavLink e useNavigate cobrem diferentes formas de navegar.', code: 'navigate("/home2")' },
}

export function FeatureDetail() {
  const { featureId = '' } = useParams()
  const detail = details[featureId]

  if (!detail) return <main className="center-page"><h1>Recurso não encontrado</h1><Link to="/home">Voltar ao início</Link></main>

  return (
    <main className="center-page">
      <span className="eyebrow">Parâmetro: {featureId}</span>
      <h1>{detail.title}</h1>
      <p>{detail.description}</p>
      <pre><code>{detail.code}</code></pre>
      <Link className="button primary" to="/home">← Voltar ao início</Link>
    </main>
  )
}
