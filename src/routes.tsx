import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { FeatureDetail } from './pages/FeatureDetail'
import { Home } from './pages/Home'
import { Home2 } from './pages/Home2'
import { NotFound } from './pages/NotFound'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="home2" element={<Home2 />} />
          <Route path="recursos/:featureId" element={<FeatureDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
