import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useEstudo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { MaterialRow, RespostaRow, RevisaoRow, SessaoRow, TopicoStatusRow } from '../lib/types'
import { Cabecalho, Erro, corTaxa } from '../components/ui'
import { aulaPorTopico } from '../data/aulas'
import { ETAPAS_TOPICO } from '../lib/srs'
import { hoje, pct, somarDias } from '../lib/util'

export default function Aulas() {
  const { topicoId } = useParams()
  const { concurso } = useEstudo()
  const navigate = useNavigate()
  const status = useTable<TopicoStatusRow>('topicos_status')

  const primeiro = concurso.disciplinas.find((d) => d.grupo === 'especificos')?.topicos[0].id ?? concurso.disciplinas[0].topicos[0].id
  const atual = topicoId ?? primeiro
  const disc = concurso.disciplinas.find((d) => d.topicos.some((t) => t.id === atual))
  const [aberta, setAberta] = useState<string | undefined>(disc?.id)

  return (
    <>
      <Cabecalho titulo="Aulas" sub="Resumo de cada tópico do edital, com o que decorar, as pegadinhas da banca, a lei seca e os seus materiais." />
      <div className="aulas">
        <aside className="card aulas-menu">
          {concurso.disciplinas.map((d) => {
            const comResumo = d.topicos.filter((t) => aulaPorTopico(t.id)).length
            return (
              <div key={d.id} className="am-disc">
                <button className="am-head" onClick={() => setAberta(aberta === d.id ? undefined : d.id)} aria-expanded={aberta === d.id}>
                  <span>{d.nome}</span>
                  <small className="muted">{comResumo ? `${comResumo}/${d.topicos.length}` : 'materiais'}</small>
                </button>
                {aberta === d.id && (
                  <ul>
                    {d.topicos.map((t) => {
                      const st = status.rows.find((s) => s.topico_id === t.id)
                      return (
                        <li key={t.id}>
                          <button className={`am-top ${t.id === atual ? 'on' : ''}`} onClick={() => navigate(`/aulas/${t.id}`)}>
                            <span className="am-ico" aria-hidden>{st?.status === 'dominado' ? '★' : st ? '✓' : aulaPorTopico(t.id) ? '•' : '○'}</span>
                            {t.nome}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </aside>
        <Conteudo key={atual} topicoId={atual} status={status} />
      </div>
    </>
  )
}

function Conteudo({ topicoId, status }: { topicoId: string; status: ReturnType<typeof useTable<TopicoStatusRow>> }) {
  const { concurso, questoes } = useEstudo()
  const revisoes = useTable<RevisaoRow>('revisoes')
  const sessoes = useTable<SessaoRow>('sessoes')
  const respostas = useTable<RespostaRow>('respostas')
  const materiais = useTable<MaterialRow>('materiais')
  const [ok, setOk] = useState<string | null>(null)

  const disc = concurso.disciplinas.find((d) => d.topicos.some((t) => t.id === topicoId))!
  const idx = disc.topicos.findIndex((t) => t.id === topicoId)
  const topico = disc.topicos[idx]
  const proximo = disc.topicos[idx + 1]
  const aula = aulaPorTopico(topicoId)
  const st = status.rows.find((s) => s.topico_id === topicoId)
  const nq = questoes.filter((q) => q.topicoId === topicoId).length
  const rs = respostas.rows.filter((r) => r.topico_id === topicoId)
  const taxa = rs.length ? rs.filter((r) => r.correta).length / rs.length : null
  const meus = materiais.rows.filter((m) => m.topico_id === topicoId)

  async function concluir(min: number) {
    await sessoes.add({ disciplina_id: disc.id, topico_id: topicoId, minutos: min, data: hoje(), tipo: 'teoria', nota: null })
    if (!st) {
      await status.add({ topico_id: topicoId, disciplina_id: disc.id, status: 'estudado', estudado_em: hoje() })
      if (!revisoes.rows.some((r) => r.topico_id === topicoId && !r.feita))
        await revisoes.addMany(ETAPAS_TOPICO.map((e) => ({ topico_id: topicoId, disciplina_id: disc.id, etapa: e, vence_em: somarDias(hoje(), e), feita: false })))
    }
    setOk(`${min} min lançados no ciclo. Revisões agendadas para 1, 7 e 30 dias.`)
  }

  return (
    <article className="aula">
      <Erro msg={materiais.erro} />
      <div className="card aula-topo">
        <span className="muted small">{disc.nome} · tópico {idx + 1} de {disc.topicos.length}</span>
        <h2 className="aula-titulo">{topico.nome}</h2>
        <div className="aula-meta">
          {st && <span className="tag ok">{st.status === 'dominado' ? 'dominado' : 'estudado'}</span>}
          <span className="tag leve">{nq} questões no banco</span>
          {taxa !== null && <span className={`tag ${corTaxa(taxa)}`}>acerto {pct(taxa)} ({rs.length})</span>}
        </div>
      </div>

      {aula ? (
        <>
          <section className="card">
            <h3 className="h3-top">Resumo</h3>
            {aula.resumo.map((p, i) => <p key={i} className="aula-p">{p}</p>)}
          </section>
          <div className="grid2">
            <section className="card decorar">
              <h3 className="h3-top">Para decorar</h3>
              <ul>{aula.decorar.map((d) => <li key={d}>{d}</li>)}</ul>
            </section>
            <section className="card pegadinhas">
              <h3 className="h3-top">Pegadinhas da banca</h3>
              <ul>{aula.pegadinhas.map((d) => <li key={d}>{d}</li>)}</ul>
            </section>
          </div>
          {aula.leis.length > 0 && <section className="card">
            <h3 className="h3-top">Lei seca</h3>
            <ul className="leis">
              {aula.leis.map((l) => (
                <li key={l.nome + (l.artigos ?? '')}>
                  <a href={l.url} target="_blank" rel="noreferrer">{l.nome} ↗</a>
                  {l.artigos && <span className="muted"> · {l.artigos}</span>}
                </li>
              ))}
            </ul>
            <p className="muted small">Textos oficiais (Planalto e gov.br). A FCC cobra a literalidade: leia os artigos indicados depois do resumo.</p>
          </section>}
        </>
      ) : (
        <section className="card">
          <p>O resumo deste tópico ainda não foi escrito. Use os seus materiais abaixo (videoaula, PDF, anotações) e registre o estudo normalmente.</p>
        </section>
      )}

      <section className="card">
        <h3 className="h3-top">Concluir o estudo</h3>
        <div className="acoes">
          <button className="btn primary" onClick={() => concluir(30)}>Estudei 30 min</button>
          <button className="btn" onClick={() => concluir(60)}>Estudei 1h</button>
          <Link className="btn" to={`/questoes?disc=${disc.id}&topico=${topicoId}`}>Fazer questões deste tópico</Link>
          {proximo && <Link className="btn link" to={`/aulas/${proximo.id}`}>Próximo tópico →</Link>}
        </div>
        {ok && <p className="aviso ok">{ok}</p>}
      </section>

      <Materiais topicoId={topicoId} lista={meus} add={materiais.add} del={materiais.del} />
    </article>
  )
}

function Materiais({
  topicoId,
  lista,
  add,
  del,
}: {
  topicoId: string
  lista: MaterialRow[]
  add: (m: Omit<MaterialRow, 'id' | 'user_id' | 'created_at'>) => Promise<MaterialRow>
  del: (id: string) => Promise<void>
}) {
  const [tipo, setTipo] = useState<'link' | 'nota'>('link')
  const [titulo, setTitulo] = useState('')
  const [url, setUrl] = useState('')
  const [texto, setTexto] = useState('')

  async function salvar() {
    if (!titulo.trim()) return
    let u = url.trim()
    if (tipo === 'link' && u && !/^https?:\/\//i.test(u)) u = 'https://' + u
    await add({ topico_id: topicoId, tipo, titulo: titulo.trim(), url: tipo === 'link' ? u || null : null, texto: tipo === 'nota' ? texto : null })
    setTitulo('')
    setUrl('')
    setTexto('')
  }

  return (
    <section className="card">
      <h3 className="h3-top">Meus materiais</h3>
      {lista.length > 0 && (
        <ul className="materiais">
          {lista.map((m) => (
            <li key={m.id}>
              <div>
                {m.tipo === 'link' && m.url ? (
                  <a href={m.url} target="_blank" rel="noreferrer">▶ {m.titulo}</a>
                ) : (
                  <strong>✎ {m.titulo}</strong>
                )}
                {m.texto && <p className="nota">{m.texto}</p>}
              </div>
              <button className="btn link small" onClick={() => del(m.id)}>excluir</button>
            </li>
          ))}
        </ul>
      )}
      <div className="tabs pequeno">
        <button className={tipo === 'link' ? 'tab on' : 'tab'} onClick={() => setTipo('link')}>Link (vídeo, PDF)</button>
        <button className={tipo === 'nota' ? 'tab on' : 'tab'} onClick={() => setTipo('nota')}>Anotação</button>
      </div>
      <div className="form-grid">
        <label>Título
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder={tipo === 'link' ? 'Ex.: Aula de infrações (YouTube)' : 'Ex.: Resumo do caderno'} />
        </label>
        {tipo === 'link' && (
          <label>Endereço
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
          </label>
        )}
      </div>
      {tipo === 'nota' && (
        <label className="full">Texto
          <textarea rows={4} value={texto} onChange={(e) => setTexto(e.target.value)} />
        </label>
      )}
      <button className="btn" onClick={salvar} disabled={!titulo.trim()}>Adicionar</button>
    </section>
  )
}
