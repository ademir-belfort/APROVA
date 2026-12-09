import { useState } from 'react'
import { Link } from 'react-router-dom'
import { aulaPorTopico } from '../data/aulas'
import { useEstudo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { RespostaRow, RevisaoRow, TopicoStatusRow } from '../lib/types'
import { Barra, Cabecalho, Erro, corTaxa } from '../components/ui'
import { ETAPAS_TOPICO } from '../lib/srs'
import { fmtData, hoje, pct, somarDias } from '../lib/util'

export default function Edital() {
  const { concurso, questoes } = useEstudo()
  const status = useTable<TopicoStatusRow>('topicos_status')
  const revisoes = useTable<RevisaoRow>('revisoes')
  const respostas = useTable<RespostaRow>('respostas')
  const [aberta, setAberta] = useState<string | null>(concurso.disciplinas[0]?.id ?? null)

  async function alternar(topicoId: string, disciplinaId: string) {
    const atual = status.rows.find((s) => s.topico_id === topicoId)
    if (!atual) {
      await status.add({ topico_id: topicoId, disciplina_id: disciplinaId, status: 'estudado', estudado_em: hoje() })
      // agenda revisões 24h, 7 e 30 dias (só se ainda não houver pendentes)
      const pendentes = revisoes.rows.some((r) => r.topico_id === topicoId && !r.feita)
      if (!pendentes)
        await revisoes.addMany(
          ETAPAS_TOPICO.map((e) => ({ topico_id: topicoId, disciplina_id: disciplinaId, etapa: e, vence_em: somarDias(hoje(), e), feita: false })),
        )
    } else if (atual.status === 'estudado') {
      await status.patch(atual.id, { status: 'dominado' })
    } else {
      await status.del(atual.id)
      for (const r of revisoes.rows.filter((x) => x.topico_id === topicoId && !x.feita)) await revisoes.del(r.id)
    }
  }

  const total = concurso.disciplinas.reduce((a, d) => a + d.topicos.length, 0)
  const ids = new Set(concurso.disciplinas.flatMap((d) => d.topicos.map((t) => t.id)))
  const feitos = status.rows.filter((s) => ids.has(s.topico_id)).length

  return (
    <>
      <Cabecalho
        titulo="Edital verticalizado"
        sub="Clique no tópico para marcar: estudado (agenda revisões em 1, 7 e 30 dias) → dominado → limpar."
      />
      <Erro msg={status.erro} />
      <section className="card">
        <div className="linha-titulo">
          <strong>{feitos} de {total} tópicos estudados</strong>
          <span className="muted">{pct(total ? feitos / total : 0)}</span>
        </div>
        <Barra valor={total ? feitos / total : 0} cor="ok" />
        {concurso.observacoes && (
          <ul className="obs">
            {concurso.observacoes.map((o) => <li key={o}>{o}</li>)}
          </ul>
        )}
        <p className="muted small">{concurso.fonte}</p>
      </section>

      {concurso.disciplinas.map((d) => {
        const vistos = d.topicos.filter((t) => status.rows.some((s) => s.topico_id === t.id)).length
        const isOpen = aberta === d.id
        return (
          <section key={d.id} className="card disciplina">
            <button className="disc-head" onClick={() => setAberta(isOpen ? null : d.id)} aria-expanded={isOpen}>
              <span>
                <strong>{d.nome}</strong>
                <small className="muted"> · {d.questoes}{d.questoesEstimadas ? '*' : ''} questões · peso {d.peso}</small>
              </span>
              <span className="disc-prog">
                <Barra valor={d.topicos.length ? vistos / d.topicos.length : 0} cor="ok" />
                <small>{vistos}/{d.topicos.length}</small>
              </span>
            </button>
            {isOpen && (
              <ul className="topicos">
                {d.topicos.map((t) => {
                  const st = status.rows.find((s) => s.topico_id === t.id)
                  const rs = respostas.rows.filter((r) => r.topico_id === t.id)
                  const taxa = rs.length ? rs.filter((r) => r.correta).length / rs.length : null
                  const nq = questoes.filter((q) => q.topicoId === t.id).length
                  const prox = revisoes.rows.filter((r) => r.topico_id === t.id && !r.feita).sort((a, b) => a.vence_em.localeCompare(b.vence_em))[0]
                  return (
                    <li key={t.id}>
                      <button className={`topico ${st?.status ?? ''}`} onClick={() => alternar(t.id, d.id)}>
                        <span className="check" aria-hidden>{st?.status === 'dominado' ? '★' : st ? '✓' : ''}</span>
                        <span className="topico-nome">{t.nome}</span>
                      </button>
                      <span className="topico-info">
                        <Link to={`/aulas/${t.id}`} className={aulaPorTopico(t.id) ? 'tag escuro link-aula' : 'tag leve link-aula'}>aula</Link>
                        {prox && <small className={prox.vence_em <= hoje() ? 'tag alerta' : 'tag leve'}>revisar {fmtData(prox.vence_em).slice(0, 5)}</small>}
                        <small className="muted">{nq} q</small>
                        {taxa !== null && <small className={`tag ${corTaxa(taxa)}`}>{pct(taxa)}</small>}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        )
      })}
      <p className="muted small">* O edital informa só o total do bloco (20 gerais, 30 específicas). A divisão por matéria é estimada.</p>
    </>
  )
}
