import type { ReactNode } from 'react'

export function Barra({ valor, meta, cor }: { valor: number; meta?: number; cor?: 'ok' | 'alerta' | 'ruim' }) {
  const v = Math.max(0, Math.min(1, valor))
  return (
    <div className="barra" role="progressbar" aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}>
      <div className={`barra-fill ${cor ?? ''}`} style={{ width: `${v * 100}%` }} />
      {meta !== undefined && <div className="barra-meta" style={{ left: `${meta * 100}%` }} />}
    </div>
  )
}

export function Kpi({ titulo, valor, sub, tom }: { titulo: string; valor: ReactNode; sub?: ReactNode; tom?: 'ok' | 'alerta' | 'ruim' }) {
  return (
    <div className={`kpi ${tom ?? ''}`}>
      <span className="kpi-t">{titulo}</span>
      <strong className="kpi-v">{valor}</strong>
      {sub && <span className="kpi-s">{sub}</span>}
    </div>
  )
}

export function Cabecalho({ titulo, sub, acoes }: { titulo: string; sub?: ReactNode; acoes?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <h1>{titulo}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {acoes && <div className="acoes">{acoes}</div>}
    </header>
  )
}

export const corTaxa = (t: number | null, corte = 0.6): 'ok' | 'alerta' | 'ruim' | undefined =>
  t === null ? undefined : t >= corte + 0.1 ? 'ok' : t >= corte ? 'alerta' : 'ruim'

export function Erro({ msg }: { msg: string | null }) {
  if (!msg) return null
  return <p className="aviso erro">Erro ao acessar os dados: {msg}</p>
}
