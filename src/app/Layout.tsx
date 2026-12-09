import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from './Auth'
import { useEstudo } from './Estudo'
import { modoLocal } from '../lib/supabase'
import { diasEntre, hoje } from '../lib/util'

const LINKS = [
  { to: '/', label: 'Painel', icon: '◧' },
  { to: '/ciclo', label: 'Ciclo', icon: '↻' },
  { to: '/edital', label: 'Edital', icon: '☰' },
  { to: '/aulas', label: 'Aulas', icon: '▶' },
  { to: '/questoes', label: 'Questões', icon: '✎' },
  { to: '/revisao', label: 'Revisão', icon: '⟲' },
  { to: '/simulado', label: 'Simulado', icon: '◷' },
  { to: '/banca', label: 'Banca', icon: '◎' },
]

export function Layout() {
  const { session, sair } = useAuth()
  const { concurso, banca } = useEstudo()
  const faltam = diasEntre(hoje(), concurso.dataProva)

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <div>
            <strong>Aprova</strong>
            <small>{banca.sigla} · {concurso.cargo}</small>
          </div>
        </div>
        <nav>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'nav active' : 'nav')}>
              <span className="nav-ico" aria-hidden>{l.icon}</span>
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="countdown">
            <strong>{faltam > 0 ? faltam : 0}</strong>
            <span>dias para a prova</span>
          </div>
          {modoLocal ? (
            <p className="muted small">Modo local: dados só neste navegador. Configure o Supabase para sincronizar.</p>
          ) : (
            <button className="btn link small" onClick={sair}>
              Sair ({session?.user.email})
            </button>
          )}
        </div>
      </aside>
      {/* Só aparece no celular: a barra lateral vira menu inferior e esconde marca e contagem */}
      <header className="topbar">
        <span className="brand-mark pequena">A</span>
        <strong>Aprova</strong>
        <span className="topbar-dias">{faltam > 0 ? faltam : 0} dias</span>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
