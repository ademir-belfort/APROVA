import { useEffect, useRef, useState } from 'react'
import type { Questao } from '../lib/types'
import { Link } from 'react-router-dom'
import { assuntoDe, buscaUrl } from '../lib/assunto'
import { aulaPorTopico } from '../data/aulas'
import { bancaPorId } from '../data/bancas'

interface Props {
  q: Questao
  numero?: number
  /** treino: mostra gabarito ao responder; simulado: só marca */
  modo: 'treino' | 'simulado'
  marcada?: string
  onMarcar?: (letra: string) => void
  onResponder?: (marcada: string, correta: boolean, segundos: number) => void
  onProxima?: () => void
}

export function QuestaoCard({ q, numero, modo, marcada: marcadaExt, onMarcar, onResponder, onProxima }: Props) {
  const [marcada, setMarcada] = useState<string | undefined>(marcadaExt)
  const [respondida, setRespondida] = useState(false)
  const inicio = useRef(Date.now())

  useEffect(() => {
    setMarcada(marcadaExt)
    setRespondida(false)
    inicio.current = Date.now()
  }, [q.id, marcadaExt])

  const opcoes: [string, string][] =
    q.tipo === 'certo_errado'
      ? [
          ['C', 'Certo'],
          ['E', 'Errado'],
        ]
      : (Object.entries(q.alternativas ?? {}) as [string, string][])

  function escolher(l: string) {
    if (respondida) return
    setMarcada(l)
    onMarcar?.(l)
  }

  function responder() {
    if (!marcada) return
    setRespondida(true)
    onResponder?.(marcada, marcada === q.gabarito, Math.round((Date.now() - inicio.current) / 1000))
  }

  const assunto = assuntoDe(q)

  return (
    <article className="card questao">
      <div className="q-meta">
        {numero !== undefined && <span className="tag escuro">Questão {numero}</span>}
        <span className="tag">{bancaPorId(q.bancaId).sigla}</span>
      </div>
      <p className="assunto">
        <span className="assunto-l">Assunto</span> {assunto.materia} › <strong>{assunto.topico}</strong>
        {assunto.referencia && <span className="muted"> · {assunto.referencia}</span>}
      </p>
      <p className="enunciado">{q.enunciado}</p>
      <div className="alternativas">
        {opcoes.map(([l, texto]) => {
          let cls = 'alt'
          if (marcada === l) cls += ' marcada'
          if (respondida && l === q.gabarito) cls += ' certa'
          if (respondida && marcada === l && l !== q.gabarito) cls += ' errada'
          return (
            <button key={l} className={cls} onClick={() => escolher(l)} disabled={respondida}>
              <span className="alt-l">{l}</span>
              <span>{texto}</span>
            </button>
          )
        })}
      </div>
      {modo === 'treino' && (
        <div className="q-acoes">
          {!respondida ? (
            <button className="btn primary" disabled={!marcada} onClick={responder}>
              Responder
            </button>
          ) : (
            <>
              <div className={`feedback ${marcada === q.gabarito ? 'ok' : 'ruim'}`}>
                <strong>{marcada === q.gabarito ? 'Acertou!' : `Errou. Gabarito: ${q.gabarito}`}</strong>
                <p>{q.comentario}</p>
                {q.fonte && <small className="muted">Fonte: {q.fonte}</small>}
              </div>
              <div className="acoes">
                <a className="btn small" href={buscaUrl(q)} target="_blank" rel="noreferrer">🔎 Pesquisar este assunto</a>
                {q.topicoId && aulaPorTopico(q.topicoId) && <Link className="btn small" to={`/aulas/${q.topicoId}`}>Ver aula do tópico</Link>}
              </div>
              {onProxima && (
                <button className="btn primary" onClick={onProxima}>
                  Próxima
                </button>
              )}
            </>
          )}
        </div>
      )}
    </article>
  )
}
