import { useEffect, useState } from 'react'
import { useEstudo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { Questao, RespostaRow, SimuladoRow } from '../lib/types'
import { Barra, Cabecalho, Erro, Kpi, corTaxa } from '../components/ui'
import { QuestaoCard } from '../components/QuestaoCard'
import { notaBanca, type ResultadoDisciplina } from '../lib/scoring'
import { disciplinaPorId } from '../data/concursos'
import { embaralhar, fmtData, pct } from '../lib/util'
import { assuntoDe, buscaUrl } from '../lib/assunto'

type Fase = 'config' | 'prova' | 'resultado'
const MIN_POR_QUESTAO = 3.4 // 4h - ~70 min de redação, dividido por 50 questões

export default function Simulado() {
  const { concurso, banca, questoes } = useEstudo()
  const respostas = useTable<RespostaRow>('respostas')
  const simulados = useTable<SimuladoRow>('simulados')
  const [fase, setFase] = useState<Fase>('config')
  const [prova, setProva] = useState<Questao[]>([])
  const [marcadas, setMarcadas] = useState<Record<string, string>>({})
  const [atual, setAtual] = useState(0)
  const [restante, setRestante] = useState(0)
  const [inicio, setInicio] = useState(0)
  const [escala, setEscala] = useState(1)
  const [resultado, setResultado] = useState<{ nota: number; habilitado: boolean; porDisc: ResultadoDisciplina[]; duracao: number } | null>(null)

  const disponiveis = concurso.disciplinas.map((d) => ({ d, n: questoes.filter((q) => q.disciplinaId === d.id && q.bancaId === banca.id).length }))

  function montar() {
    const jaFeitas = new Set(respostas.rows.map((r) => r.questao_id))
    const sel: Questao[] = []
    for (const d of concurso.disciplinas) {
      const alvo = Math.max(1, Math.round(d.questoes * escala))
      const pool = questoes.filter((q) => q.disciplinaId === d.id && q.bancaId === banca.id)
      // prioriza as que você ainda não respondeu
      const ordenadas = [...embaralhar(pool.filter((q) => !jaFeitas.has(q.id))), ...embaralhar(pool.filter((q) => jaFeitas.has(q.id)))]
      sel.push(...ordenadas.slice(0, alvo))
    }
    // gerais primeiro, como no caderno da FCC
    setProva(sel)
    setMarcadas({})
    setAtual(0)
    setRestante(Math.round(sel.length * MIN_POR_QUESTAO * 60))
    setInicio(Date.now())
    setFase('prova')
  }

  useEffect(() => {
    if (fase !== 'prova') return
    const t = window.setInterval(() => setRestante((s) => s - 1), 1000)
    return () => window.clearInterval(t)
  }, [fase])

  useEffect(() => {
    if (fase === 'prova' && restante <= 0 && prova.length) finalizar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restante])

  async function finalizar() {
    const porDisc: ResultadoDisciplina[] = concurso.disciplinas
      .map((d) => {
        const qs = prova.filter((q) => q.disciplinaId === d.id)
        const certas = qs.filter((q) => marcadas[q.id] === q.gabarito).length
        const brancos = qs.filter((q) => !marcadas[q.id]).length
        return { disciplinaId: d.id, certas, brancos, erradas: qs.length - certas - brancos, total: qs.length }
      })
      .filter((r) => r.total > 0)
    const nota = notaBanca(concurso, banca, porDisc)
    const duracao = Math.round((Date.now() - inicio) / 1000)
    const habilitado = nota >= concurso.notaMinima
    setResultado({ nota, habilitado, porDisc, duracao })
    setFase('resultado')
    await respostas.addMany(
      prova
        .filter((q) => marcadas[q.id])
        .map((q) => ({
          questao_id: q.id,
          disciplina_id: q.disciplinaId,
          topico_id: q.topicoId ?? null,
          banca_id: q.bancaId,
          marcada: marcadas[q.id],
          correta: marcadas[q.id] === q.gabarito,
          segundos: 0,
          origem: 'simulado' as const,
        })),
    )
    await simulados.add({
      concurso_id: concurso.id,
      banca_id: banca.id,
      nota: Number(nota.toFixed(2)),
      habilitado,
      duracao_seg: duracao,
      detalhes: { porDisciplina: porDisc, questoes: prova.length },
    })
  }

  if (fase === 'prova') {
    const q = prova[atual]
    const respondidas = Object.keys(marcadas).length
    return (
      <>
        <div className="prova-bar">
          <span className={restante < 600 ? 'tempo alerta' : 'tempo'}>
            ⏱ {String(Math.floor(Math.max(0, restante) / 3600)).padStart(2, '0')}:{String(Math.floor((Math.max(0, restante) % 3600) / 60)).padStart(2, '0')}:{String(Math.max(0, restante) % 60).padStart(2, '0')}
          </span>
          <span className="muted">{respondidas}/{prova.length} marcadas</span>
          <button className="btn primary" onClick={() => { if (respondidas === prova.length || confirm(`Há ${prova.length - respondidas} em branco. Na ${banca.sigla} o branco ${banca.penalidadeErro ? 'não desconta' : 'vale zero e o chute não desconta'}. Finalizar mesmo assim?`)) finalizar() }}>
            Entregar prova
          </button>
        </div>
        <div className="mapa">
          {prova.map((x, i) => (
            <button key={x.id} className={`mapa-b ${marcadas[x.id] ? 'ok' : ''} ${i === atual ? 'atual' : ''}`} onClick={() => setAtual(i)}>
              {i + 1}
            </button>
          ))}
        </div>
        {q && (
          <QuestaoCard q={q} numero={atual + 1} modo="simulado" marcada={marcadas[q.id]} onMarcar={(l) => setMarcadas({ ...marcadas, [q.id]: l })} />
        )}
        <div className="nav-prova">
          <button className="btn" disabled={atual === 0} onClick={() => setAtual(atual - 1)}>← Anterior</button>
          <button className="btn" disabled={atual === prova.length - 1} onClick={() => setAtual(atual + 1)}>Próxima →</button>
        </div>
      </>
    )
  }

  if (fase === 'resultado' && resultado) {
    const erradas = prova.filter((q) => marcadas[q.id] !== q.gabarito)
    return (
      <>
        <Cabecalho titulo="Resultado do simulado" sub={`Correção no critério ${banca.sigla}: ${banca.penalidadeErro ? 'cada errada anula uma certa' : 'sem desconto por erro'}, específicas com peso 2.`}
          acoes={<button className="btn primary" onClick={() => setFase('config')}>Novo simulado</button>} />
        <section className="kpis">
          <Kpi titulo="Nota (0 a 10)" valor={resultado.nota.toFixed(2)} tom={resultado.habilitado ? 'ok' : 'ruim'} sub={resultado.habilitado ? `habilitado (mínimo ${concurso.notaMinima})` : `abaixo do mínimo de ${concurso.notaMinima}`} />
          <Kpi titulo="Acertos" valor={`${resultado.porDisc.reduce((a, r) => a + r.certas, 0)}/${prova.length}`} />
          <Kpi titulo="Tempo" valor={`${Math.round(resultado.duracao / 60)} min`} sub={`${(resultado.duracao / 60 / prova.length).toFixed(1)} min por questão`} />
        </section>
        <section className="card">
          <h2>Por matéria</h2>
          <div className="tabela-barras">
            {resultado.porDisc.map((r) => {
              const taxa = r.total ? r.certas / r.total : 0
              return (
                <div key={r.disciplinaId} className="tb-linha">
                  <div className="tb-nome">
                    <span>{disciplinaPorId(r.disciplinaId)?.nome}</span>
                    <small className="muted">{r.certas} certas · {r.erradas} erradas · {r.brancos} em branco</small>
                  </div>
                  <Barra valor={taxa} meta={0.6} cor={corTaxa(taxa)} />
                  <span className="tb-val">{pct(taxa)}</span>
                </div>
              )
            })}
          </div>
        </section>
        {erradas.length > 0 && (
          <section className="card">
            <h2>Revise o que errou ({erradas.length})</h2>
            {erradas.map((q) => (
              <div key={q.id} className="revisao-erro">
                <p className="assunto">
                  <span className="assunto-l">Assunto</span> {assuntoDe(q).materia} › <strong>{assuntoDe(q).topico}</strong>
                  {assuntoDe(q).referencia && <span className="muted"> · {assuntoDe(q).referencia}</span>}
                </p>
                <p className="enunciado">{q.enunciado}</p>
                <p>
                  Você marcou <strong>{marcadas[q.id] ?? 'nada'}</strong> · gabarito <strong>{q.gabarito}</strong>
                  {q.alternativas?.[q.gabarito as 'A'] ? `: ${q.alternativas[q.gabarito as 'A']}` : ''}
                </p>
                <p className="muted">{q.comentario}</p>
                <a className="btn small" href={buscaUrl(q)} target="_blank" rel="noreferrer">🔎 Pesquisar este assunto</a>
              </div>
            ))}
          </section>
        )}
      </>
    )
  }

  const total = Math.round(disponiveis.reduce((a, x) => a + Math.min(x.n, Math.max(1, Math.round(x.d.questoes * escala))), 0))
  return (
    <>
      <Cabecalho titulo="Simulado no formato da banca" sub={`Monta a prova com a distribuição do edital (${concurso.disciplinas.reduce((a, d) => a + d.questoes, 0)} questões) e corrige pela regra da ${banca.sigla}.`} />
      <Erro msg={simulados.erro} />
      <section className="card">
        <h2>Tamanho</h2>
        <div className="dias">
          {[
            [1, 'Prova completa'],
            [0.5, 'Meia prova'],
            [0.2, 'Rápido'],
          ].map(([v, l]) => (
            <button key={l} className={escala === v ? 'chip on' : 'chip'} onClick={() => setEscala(v as number)}>{l}</button>
          ))}
        </div>
        <table className="tabela">
          <thead><tr><th>Matéria</th><th>Na prova</th><th>Neste simulado</th><th>No banco ({banca.sigla})</th></tr></thead>
          <tbody>
            {disponiveis.map(({ d, n }) => {
              const alvo = Math.max(1, Math.round(d.questoes * escala))
              return (
                <tr key={d.id}>
                  <td>{d.nome}</td>
                  <td>{d.questoes}</td>
                  <td className={n < alvo ? 'txt-alerta' : ''}>{Math.min(n, alvo)}{n < alvo ? ` (faltam ${alvo - n})` : ''}</td>
                  <td>{n}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="muted small">
          {total} questões · tempo de {Math.round(total * MIN_POR_QUESTAO)} min (ritmo da prova real, descontando a redação). Questões que você ainda não respondeu entram primeiro.
          Matérias com poucas questões no banco ficam com menos itens: importe mais em Questões.
        </p>
        <button className="btn primary" onClick={montar} disabled={total === 0}>Começar simulado</button>
      </section>
      {simulados.rows.length > 0 && (
        <section className="card">
          <h2>Histórico</h2>
          <table className="tabela">
            <thead><tr><th>Data</th><th>Questões</th><th>Nota</th><th>Situação</th></tr></thead>
            <tbody>
              {[...simulados.rows].reverse().map((s) => (
                <tr key={s.id}>
                  <td>{fmtData(s.created_at ?? '')}</td>
                  <td>{s.detalhes.questoes}</td>
                  <td><strong>{Number(s.nota).toFixed(2)}</strong></td>
                  <td className={s.habilitado ? 'txt-ok' : 'txt-ruim'}>{s.habilitado ? 'Habilitado' : 'Abaixo do corte'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  )
}
