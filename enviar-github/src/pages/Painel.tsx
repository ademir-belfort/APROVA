import { Link } from 'react-router-dom'
import { useEstudo, usePlanoEfetivo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { FlashcardRow, RespostaRow, RevisaoRow, SessaoRow, SimuladoRow, TopicoStatusRow } from '../lib/types'
import { Barra, Cabecalho, Kpi, corTaxa } from '../components/ui'
import { diasEntre, fmtData, fmtHoras, hoje, pct, somarDias } from '../lib/util'
import { estatisticasPorDisciplina, projecao } from '../lib/scoring'
import { montarCiclo, ordemIntercalada, proximoBloco } from '../lib/ciclo'
import { disciplinaPorId } from '../data/concursos'

export default function Painel() {
  const { concurso, banca, plano } = useEstudo()
  const planoEf = usePlanoEfetivo()
  const sessoes = useTable<SessaoRow>('sessoes')
  const respostas = useTable<RespostaRow>('respostas')
  const status = useTable<TopicoStatusRow>('topicos_status')
  const revisoes = useTable<RevisaoRow>('revisoes')
  const flash = useTable<FlashcardRow>('flashcards')
  const simulados = useTable<SimuladoRow>('simulados')

  const h = hoje()
  const faltam = diasEntre(h, concurso.dataProva)
  const inicioSemana = somarDias(h, -((new Date().getDay() + 6) % 7)) // segunda
  const minSemana = sessoes.rows.filter((s) => s.data >= inicioSemana).reduce((a, s) => a + s.minutos, 0)
  const minTotal = sessoes.rows.reduce((a, s) => a + s.minutos, 0)
  const totalTopicos = concurso.disciplinas.reduce((a, d) => a + d.topicos.length, 0)
  const idsTopicos = new Set(concurso.disciplinas.flatMap((d) => d.topicos.map((t) => t.id)))
  const vistos = status.rows.filter((s) => idsTopicos.has(s.topico_id)).length
  const acertos = respostas.rows.filter((r) => r.correta).length
  const taxaGeral = respostas.rows.length ? acertos / respostas.rows.length : null
  const proj = projecao(concurso, banca, respostas.rows)
  const revHoje = revisoes.rows.filter((r) => !r.feita && r.vence_em <= h).length + flash.rows.filter((f) => f.vence_em <= h).length
  const stats = estatisticasPorDisciplina(concurso, respostas.rows)
  const blocos = ordemIntercalada(concurso, montarCiclo(concurso, planoEf, respostas.rows, sessoes.rows))
  const prox = proximoBloco(blocos)
  const proximosEventos = concurso.cronograma.filter((e) => e.data >= h).slice(0, 4)
  const sims = simulados.rows.slice(-10)

  return (
    <>
      <Cabecalho
        titulo={`${concurso.cargo} · ${concurso.orgao.split(' (')[0]}`}
        sub={`Banca ${banca.sigla} · prova em ${fmtData(concurso.dataProva)} · nota mínima ${concurso.notaMinima.toFixed(1)} na objetiva`}
      />

      {!plano && (
        <div className="card destaque">
          <strong>Comece pelo seu ciclo.</strong> Informe quantas horas por semana você consegue estudar e como você se sente em cada matéria.{' '}
          <Link to="/ciclo" className="btn primary small">Montar meu ciclo</Link>
        </div>
      )}

      <section className="kpis">
        <Kpi titulo="Dias para a prova" valor={faltam > 0 ? faltam : 'Hoje'} sub={`${Math.max(0, Math.floor(faltam / 7))} semanas`} />
        <Kpi
          titulo="Horas nesta semana"
          valor={fmtHoras(minSemana)}
          sub={`meta ${planoEf.horas_semana}h · total ${fmtHoras(minTotal)}`}
          tom={minSemana >= planoEf.horas_semana * 60 ? 'ok' : undefined}
        />
        <Kpi titulo="Edital estudado" valor={pct(totalTopicos ? vistos / totalTopicos : 0)} sub={`${vistos} de ${totalTopicos} tópicos`} />
        <Kpi titulo="Acerto em questões" valor={taxaGeral === null ? '–' : pct(taxaGeral)} sub={`${respostas.rows.length} respondidas`} tom={corTaxa(taxaGeral)} />
        <Kpi
          titulo={`Nota projetada (${banca.sigla})`}
          valor={proj.nota.toFixed(1)}
          sub={proj.confiavel < concurso.disciplinas.length ? `base em ${proj.confiavel}/${concurso.disciplinas.length} matérias` : proj.habilitado ? 'acima do corte' : 'abaixo do corte'}
          tom={proj.confiavel ? (proj.habilitado ? 'ok' : 'ruim') : undefined}
        />
        <Kpi titulo="Revisões para hoje" valor={revHoje} sub={revHoje ? <Link to="/revisao">revisar agora</Link> : 'em dia'} tom={revHoje ? 'alerta' : 'ok'} />
      </section>

      <div className="grid2">
        <section className="card">
          <h2>Próximo passo</h2>
          {prox ? (
            <div className="proximo">
              <div>
                <span className="muted small">Próximo bloco do ciclo</span>
                <strong className="grande">{disciplinaPorId(prox.disciplinaId)?.nome}</strong>
                <span className="muted">
                  faltam {fmtHoras(prox.metaMin - prox.feitoMin)} de {fmtHoras(prox.metaMin)} nesta volta
                </span>
              </div>
              <Link to="/ciclo" className="btn primary">Registrar estudo</Link>
            </div>
          ) : (
            <p>Volta do ciclo completa. Em Ciclo, clique em "Nova volta".</p>
          )}
          <h3>Próximas datas</h3>
          <ul className="timeline">
            {proximosEventos.map((e) => (
              <li key={e.data + e.evento}>
                <span className="tl-data">{fmtData(e.data)}</span>
                <span>{e.evento}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2>Desempenho por matéria</h2>
          <p className="muted small">Linha vertical = 60% de acerto, o mínimo para a nota de corte. Peso 2 nas específicas.</p>
          <div className="tabela-barras">
            {concurso.disciplinas.map((d) => {
              const s = stats.find((x) => x.disciplinaId === d.id)!
              const min = sessoes.rows.filter((x) => x.disciplina_id === d.id).reduce((a, x) => a + x.minutos, 0)
              return (
                <div key={d.id} className="tb-linha">
                  <div className="tb-nome">
                    <span>{d.nome}</span>
                    <small className="muted">
                      {d.questoes}q · peso {d.peso} · {fmtHoras(min)}
                    </small>
                  </div>
                  <Barra valor={s.taxa ?? 0} meta={0.6} cor={corTaxa(s.taxa)} />
                  <span className="tb-val">{s.taxa === null ? '–' : pct(s.taxa)}</span>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      <section className="card">
        <h2>Evolução nos simulados</h2>
        {sims.length === 0 ? (
          <p className="muted">
            Nenhum simulado ainda. <Link to="/simulado">Faça o primeiro</Link> para medir sua nota no formato {banca.sigla}.
          </p>
        ) : (
          <GraficoLinha pontos={sims.map((s) => ({ x: fmtData(s.created_at ?? h).slice(0, 5), y: s.nota }))} corte={concurso.notaMinima} />
        )}
      </section>
    </>
  )
}

function GraficoLinha({ pontos, corte }: { pontos: { x: string; y: number }[]; corte: number }) {
  const W = 640
  const H = 200
  const P = 32
  const sx = (i: number) => P + (pontos.length === 1 ? (W - 2 * P) / 2 : (i * (W - 2 * P)) / (pontos.length - 1))
  const sy = (v: number) => H - P - (v / 10) * (H - 2 * P)
  const path = pontos.map((p, i) => `${i ? 'L' : 'M'}${sx(i)},${sy(p.y)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="grafico" role="img" aria-label="Notas dos simulados">
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <g key={v}>
          <line x1={P} x2={W - P} y1={sy(v)} y2={sy(v)} className="grid-l" />
          <text x={P - 8} y={sy(v) + 4} className="eixo" textAnchor="end">{v}</text>
        </g>
      ))}
      <line x1={P} x2={W - P} y1={sy(corte)} y2={sy(corte)} className="corte" />
      <text x={W - P} y={sy(corte) - 6} className="eixo corte-t" textAnchor="end">corte {corte}</text>
      <path d={path} className="linha" />
      {pontos.map((p, i) => (
        <g key={i}>
          <circle cx={sx(i)} cy={sy(p.y)} r={4} className={p.y >= corte ? 'pt ok' : 'pt ruim'} />
          <text x={sx(i)} y={sy(p.y) - 10} textAnchor="middle" className="eixo">{p.y.toFixed(1)}</text>
          <text x={sx(i)} y={H - 10} textAnchor="middle" className="eixo">{p.x}</text>
        </g>
      ))}
    </svg>
  )
}
