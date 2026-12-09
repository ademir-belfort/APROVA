import { useEffect, useMemo, useRef, useState } from 'react'
import { useEstudo, usePlanoEfetivo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { RespostaRow, SessaoRow } from '../lib/types'
import { Barra, Cabecalho, Erro } from '../components/ui'
import { CONCURSOS, disciplinaPorId, topicoPorId } from '../data/concursos'
import { montarCiclo, ordemIntercalada } from '../lib/ciclo'
import { fmtData, fmtHoras, hoje } from '../lib/util'

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const NIVEIS = ['', 'Muito fraco', 'Fraco', 'Médio', 'Bom', 'Forte']

export default function Ciclo() {
  const { concurso, plano, salvarPlano } = useEstudo()
  const planoEf = usePlanoEfetivo()
  const sessoes = useTable<SessaoRow>('sessoes')
  const respostas = useTable<RespostaRow>('respostas')
  const [editando, setEditando] = useState(!plano)

  const blocos = useMemo(
    () => ordemIntercalada(concurso, montarCiclo(concurso, planoEf, respostas.rows, sessoes.rows)),
    [concurso, planoEf, respostas.rows, sessoes.rows],
  )
  const totalMeta = blocos.reduce((a, b) => a + b.metaMin, 0)
  const totalFeito = blocos.reduce((a, b) => a + Math.min(b.feitoMin, b.metaMin), 0)

  return (
    <>
      <Cabecalho
        titulo="Ciclo de estudos"
        sub="O tempo de cada matéria sai do peso no edital, do seu nível declarado e do seu acerto nas questões. Termine todos os blocos e comece uma nova volta."
        acoes={
          <>
            <button className="btn" onClick={() => setEditando(!editando)}>{editando ? 'Fechar ajustes' : 'Ajustar plano'}</button>
            <button className="btn" onClick={() => salvarPlano({ ciclo_inicio: new Date().toISOString() })}>Nova volta</button>
          </>
        }
      />
      <Erro msg={sessoes.erro} />

      {editando && <AjustePlano onSalvo={() => setEditando(false)} />}

      <div className="grid2">
        <section className="card">
          <div className="linha-titulo">
            <h2>Volta atual</h2>
            <span className="muted small">desde {fmtData(planoEf.ciclo_inicio)} · {fmtHoras(totalFeito)} de {fmtHoras(totalMeta)}</span>
          </div>
          <Barra valor={totalMeta ? totalFeito / totalMeta : 0} cor="ok" />
          <ol className="ciclo">
            {blocos.map((b) => {
              const d = disciplinaPorId(b.disciplinaId)!
              const feito = b.feitoMin >= b.metaMin
              return (
                <li key={b.disciplinaId} className={feito ? 'feito' : ''}>
                  <div className="ciclo-top">
                    <span>
                      {feito ? '✓ ' : ''}
                      <strong>{d.nome}</strong> <small className="muted">{d.grupo === 'especificos' ? 'específica · peso 2' : 'geral'}</small>
                    </span>
                    <span className="muted small">{fmtHoras(b.feitoMin)} / {fmtHoras(b.metaMin)}</span>
                  </div>
                  <Barra valor={b.metaMin ? b.feitoMin / b.metaMin : 0} cor={feito ? 'ok' : undefined} />
                </li>
              )
            })}
          </ol>
        </section>

        <RegistrarSessao sugestao={blocos.find((b) => b.feitoMin < b.metaMin)?.disciplinaId} onSalvar={sessoes.add} />
      </div>

      <section className="card">
        <h2>Últimas sessões</h2>
        {sessoes.rows.length === 0 ? (
          <p className="muted">Nenhuma sessão registrada ainda.</p>
        ) : (
          <table className="tabela">
            <thead>
              <tr><th>Data</th><th>Matéria</th><th>Tópico</th><th>Tipo</th><th>Tempo</th><th></th></tr>
            </thead>
            <tbody>
              {[...sessoes.rows].reverse().slice(0, 15).map((s) => (
                <tr key={s.id}>
                  <td>{fmtData(s.data)}</td>
                  <td>{disciplinaPorId(s.disciplina_id)?.nome}</td>
                  <td className="muted">{topicoPorId(s.topico_id)?.nome ?? '–'}</td>
                  <td>{s.tipo}</td>
                  <td>{fmtHoras(s.minutos)}</td>
                  <td><button className="btn link small" onClick={() => sessoes.del(s.id)}>excluir</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  )
}

function AjustePlano({ onSalvo }: { onSalvo: () => void }) {
    const { concurso, salvarPlano } = useEstudo()
    const planoEf = usePlanoEfetivo()
    const [concursoId, setConcursoId] = useState(planoEf.concurso_id)
    const [horas, setHoras] = useState(planoEf.horas_semana)
    const [dias, setDias] = useState<number[]>(planoEf.dias_semana)
    const [niveis, setNiveis] = useState<Record<string, number>>(planoEf.niveis)
    const c = CONCURSOS.find((x) => x.id === concursoId) ?? concurso

    return (
      <section className="card">
        <h2>Seu plano</h2>
        <div className="form-grid">
          <label>
            Concurso alvo
            <select value={concursoId} onChange={(e) => setConcursoId(e.target.value)}>
              {CONCURSOS.map((x) => (
                <option key={x.id} value={x.id}>{x.cargo} · {x.orgao}</option>
              ))}
            </select>
          </label>
          <label>
            Horas líquidas por semana: <strong>{horas}h</strong> ({dias.length ? (horas / dias.length).toFixed(1) : 0}h por dia)
            <input type="range" min={4} max={45} step={1} value={horas} onChange={(e) => setHoras(Number(e.target.value))} />
          </label>
        </div>
        <div className="dias">
          {DIAS.map((d, i) => (
            <button
              key={d}
              className={dias.includes(i) ? 'chip on' : 'chip'}
              onClick={() => setDias(dias.includes(i) ? dias.filter((x) => x !== i) : [...dias, i].sort())}
            >
              {d}
            </button>
          ))}
        </div>
        <h3>Como você está em cada matéria?</h3>
        <div className="niveis">
          {c.disciplinas.map((d) => (
            <div key={d.id} className="nivel-linha">
              <span>{d.nome}</span>
              <div className="nivel-opcoes">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    title={NIVEIS[n]}
                    className={(niveis[d.id] ?? 3) === n ? 'chip on' : 'chip'}
                    onClick={() => setNiveis({ ...niveis, [d.id]: n })}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <small className="muted">{NIVEIS[niveis[d.id] ?? 3]}</small>
            </div>
          ))}
        </div>
        <button
          className="btn primary"
          onClick={async () => {
            await salvarPlano({ concurso_id: concursoId, horas_semana: horas, dias_semana: dias, niveis })
            onSalvo()
          }}
        >
          Salvar plano
        </button>
      </section>
    )
  }

function RegistrarSessao({ sugestao, onSalvar }: { sugestao?: string; onSalvar: (s: Omit<SessaoRow, 'id' | 'user_id' | 'created_at'>) => Promise<SessaoRow> }) {
    const { concurso } = useEstudo()
    const [disc, setDisc] = useState(sugestao ?? concurso.disciplinas[0].id)
    const [top, setTop] = useState('')
    const [min, setMin] = useState(60)
    const [tipo, setTipo] = useState<SessaoRow['tipo']>('teoria')
    const [data, setData] = useState(hoje())
    const [rodando, setRodando] = useState(false)
    const [seg, setSeg] = useState(0)
    const [ok, setOk] = useState(false)
    const timer = useRef<number | null>(null)

    useEffect(() => {
      if (!rodando) return
      timer.current = window.setInterval(() => setSeg((s) => s + 1), 1000)
      return () => {
        if (timer.current) window.clearInterval(timer.current)
      }
    }, [rodando])

    const d = concurso.disciplinas.find((x) => x.id === disc)

    async function salvar(minutos: number) {
      if (minutos <= 0) return
      await onSalvar({ disciplina_id: disc, topico_id: top || null, minutos, data, tipo, nota: null })
      setSeg(0)
      setRodando(false)
      setOk(true)
      setTimeout(() => setOk(false), 2500)
    }

    return (
      <section className="card">
        <h2>Registrar estudo</h2>
        <div className="cronometro">
          <span className="crono-v">
            {String(Math.floor(seg / 3600)).padStart(2, '0')}:{String(Math.floor((seg % 3600) / 60)).padStart(2, '0')}:{String(seg % 60).padStart(2, '0')}
          </span>
          <button className="btn" onClick={() => setRodando(!rodando)}>{rodando ? 'Pausar' : seg ? 'Continuar' : 'Iniciar cronômetro'}</button>
          {seg >= 60 && <button className="btn primary" onClick={() => salvar(Math.round(seg / 60))}>Salvar {Math.round(seg / 60)} min</button>}
        </div>
        <div className="form-grid">
          <label>
            Matéria
            <select value={disc} onChange={(e) => { setDisc(e.target.value); setTop('') }}>
              {concurso.disciplinas.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
            </select>
          </label>
          <label>
            Tópico (opcional)
            <select value={top} onChange={(e) => setTop(e.target.value)}>
              <option value="">–</option>
              {d?.topicos.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
            </select>
          </label>
          <label>
            Tipo
            <select value={tipo} onChange={(e) => setTipo(e.target.value as SessaoRow['tipo'])}>
              <option value="teoria">Teoria</option>
              <option value="questoes">Questões</option>
              <option value="revisao">Revisão</option>
              <option value="simulado">Simulado</option>
            </select>
          </label>
          <label>
            Data
            <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
          </label>
          <label>
            Minutos
            <input type="number" min={5} step={5} value={min} onChange={(e) => setMin(Number(e.target.value))} />
          </label>
        </div>
        <button className="btn primary" onClick={() => salvar(min)}>Lançar {fmtHoras(min)}</button>
        {ok && <p className="aviso ok">Sessão registrada.</p>}
      </section>
    )
  }
