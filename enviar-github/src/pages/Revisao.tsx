import { useState } from 'react'
import { useEstudo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { FlashcardRow, RevisaoRow, SessaoRow } from '../lib/types'
import { Cabecalho, Erro } from '../components/ui'
import { disciplinaPorId, topicoPorId } from '../data/concursos'
import { proximaRevisao, type Avaliacao } from '../lib/srs'
import { fmtData, hoje } from '../lib/util'

export default function Revisao() {
  const revisoes = useTable<RevisaoRow>('revisoes')
  const flash = useTable<FlashcardRow>('flashcards')
  const sessoes = useTable<SessaoRow>('sessoes')
  const h = hoje()
  const vencidas = revisoes.rows.filter((r) => !r.feita && r.vence_em <= h).sort((a, b) => a.vence_em.localeCompare(b.vence_em))
  const futuras = revisoes.rows.filter((r) => !r.feita && r.vence_em > h).sort((a, b) => a.vence_em.localeCompare(b.vence_em))
  const cardsHoje = flash.rows.filter((f) => f.vence_em <= h)

  return (
    <>
      <Cabecalho
        titulo="Revisão espaçada"
        sub="Tópicos voltam em 1, 7 e 30 dias depois de estudados. Flashcards seguem o algoritmo SM-2: quanto mais fácil, mais tempo até voltar."
      />
      <Erro msg={revisoes.erro ?? flash.erro} />
      <div className="grid2">
        <section className="card">
          <h2>Tópicos para revisar hoje ({vencidas.length})</h2>
          {vencidas.length === 0 ? (
            <p className="muted">Nada vencido. Marque tópicos como estudados no Edital para gerar revisões.</p>
          ) : (
            <ul className="lista-rev">
              {vencidas.map((r) => (
                <li key={r.id}>
                  <div>
                    <strong>{topicoPorId(r.topico_id)?.nome}</strong>
                    <small className="muted">
                      {disciplinaPorId(r.disciplina_id)?.nome} · revisão de {r.etapa === 1 ? '24h' : `${r.etapa} dias`} · venceu {fmtData(r.vence_em)}
                    </small>
                  </div>
                  <button
                    className="btn small primary"
                    onClick={async () => {
                      await revisoes.patch(r.id, { feita: true })
                      await sessoes.add({ disciplina_id: r.disciplina_id, topico_id: r.topico_id, minutos: 15, data: h, tipo: 'revisao', nota: null })
                    }}
                  >
                    Revisei (+15 min)
                  </button>
                </li>
              ))}
            </ul>
          )}
          {futuras.length > 0 && (
            <>
              <h3>Próximas</h3>
              <ul className="lista-rev futuras">
                {futuras.slice(0, 8).map((r) => (
                  <li key={r.id}>
                    <span>{topicoPorId(r.topico_id)?.nome}</span>
                    <small className="muted">{fmtData(r.vence_em)}</small>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="card">
          <h2>Flashcards de hoje ({cardsHoje.length})</h2>
          {cardsHoje.length === 0 ? (
            <p className="muted">Nenhum card para hoje. Total no baralho: {flash.rows.length}.</p>
          ) : (
            <Estudar card={cardsHoje[0]} restantes={cardsHoje.length} onAvaliar={(n) => flash.patch(cardsHoje[0].id, proximaRevisao(cardsHoje[0], n))} />
          )}
        </section>
      </div>
      <NovoCard onCriar={flash.add} />
      {flash.rows.length > 0 && (
        <section className="card">
          <h2>Baralho ({flash.rows.length})</h2>
          <table className="tabela">
            <thead><tr><th>Frente</th><th>Matéria</th><th>Próxima</th><th></th></tr></thead>
            <tbody>
              {flash.rows.slice(-30).reverse().map((f) => (
                <tr key={f.id}>
                  <td className="trunc">{f.frente}</td>
                  <td>{disciplinaPorId(f.disciplina_id)?.nome}</td>
                  <td>{fmtData(f.vence_em)}</td>
                  <td><button className="btn link small" onClick={() => flash.del(f.id)}>excluir</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  )
}

function Estudar({ card, restantes, onAvaliar }: { card: FlashcardRow; restantes: number; onAvaliar: (n: Avaliacao) => Promise<void> }) {
  const [virado, setVirado] = useState(false)
  const botoes: [Avaliacao, string][] = [
    [0, 'Errei'],
    [1, 'Difícil'],
    [2, 'Bom'],
    [3, 'Fácil'],
  ]
  return (
    <div className="flashcard" key={card.id}>
      <small className="muted">{disciplinaPorId(card.disciplina_id)?.nome} · faltam {restantes}</small>
      <p className="frente">{card.frente}</p>
      {virado ? (
        <>
          <p className="verso">{card.verso}</p>
          <div className="aval">
            {botoes.map(([n, l]) => (
              <button key={n} className={`btn aval-${n}`} onClick={async () => { await onAvaliar(n); setVirado(false) }}>
                {l}
                <small>{proximaRevisao(card, n).intervalo}d</small>
              </button>
            ))}
          </div>
        </>
      ) : (
        <button className="btn primary" onClick={() => setVirado(true)}>Mostrar resposta</button>
      )}
    </div>
  )
}

function NovoCard({ onCriar }: { onCriar: (f: Omit<FlashcardRow, 'id' | 'user_id' | 'created_at'>) => Promise<FlashcardRow> }) {
  const { concurso } = useEstudo()
  const [disc, setDisc] = useState(concurso.disciplinas[0].id)
  const [frente, setFrente] = useState('')
  const [verso, setVerso] = useState('')
  return (
    <section className="card">
      <h2>Novo flashcard</h2>
      <div className="form-grid">
        <label>Matéria
          <select value={disc} onChange={(e) => setDisc(e.target.value)}>
            {concurso.disciplinas.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}
          </select>
        </label>
      </div>
      <div className="grid2">
        <label className="full">Frente (pergunta)
          <textarea rows={3} value={frente} onChange={(e) => setFrente(e.target.value)} placeholder="Ex.: Prazo para transferir o CRV após a venda?" />
        </label>
        <label className="full">Verso (resposta)
          <textarea rows={3} value={verso} onChange={(e) => setVerso(e.target.value)} placeholder="30 dias (art. 123, § 1º, CTB)" />
        </label>
      </div>
      <button
        className="btn primary"
        disabled={!frente.trim() || !verso.trim()}
        onClick={async () => {
          await onCriar({ disciplina_id: disc, frente: frente.trim(), verso: verso.trim(), intervalo: 0, facilidade: 2.5, repeticoes: 0, vence_em: hoje() })
          setFrente('')
          setVerso('')
        }}
      >
        Adicionar
      </button>
    </section>
  )
}
