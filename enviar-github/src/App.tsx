import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, Login, useAuth } from './app/Auth'
import { EstudoProvider } from './app/Estudo'
import { Layout } from './app/Layout'
import { supabase } from './lib/supabase'
import Painel from './pages/Painel'
import Ciclo from './pages/Ciclo'
import Edital from './pages/Edital'
import Aulas from './pages/Aulas'
import Questoes from './pages/Questoes'
import Revisao from './pages/Revisao'
import Simulado from './pages/Simulado'
import BancaPage from './pages/Banca'

function Rotas() {
  const { session, pronto } = useAuth()
  if (!pronto) return <div className="loading">Carregando...</div>
  if (supabase && !session) return <Login />
  return (
    // a key força recarregar os dados ao trocar de usuário
    <EstudoProvider key={session?.user.id ?? 'local'}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Painel />} />
          <Route path="ciclo" element={<Ciclo />} />
          <Route path="edital" element={<Edital />} />
          <Route path="aulas" element={<Aulas />} />
          <Route path="aulas/:topicoId" element={<Aulas />} />
          <Route path="questoes" element={<Questoes />} />
          <Route path="revisao" element={<Revisao />} />
          <Route path="simulado" element={<Simulado />} />
          <Route path="banca" element={<BancaPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </EstudoProvider>
  )
}

// Aberto como arquivo (file://) ou no GitHub Pages (VITE_HASH_ROUTER=1) só funciona com rotas por hash
const usarHash = window.location.protocol === 'file:' || import.meta.env.VITE_HASH_ROUTER === '1'
const Router = usarHash ? HashRouter : BrowserRouter

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Rotas />
      </Router>
    </AuthProvider>
  )
}
