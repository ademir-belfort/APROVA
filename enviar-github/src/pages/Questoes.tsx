import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useEstudo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { FlashcardRow, Letra, QuestaoUsuarioRow, RespostaRow } from '../lib/types'
import { Cabecalho, Erro, corTaxa } from '../components/ui'
import { QuestaoCard } from '../components/QuestaoCard'
import { BANCAS } from '../data/bancas'
import { embaralhar, hoje, pct } from '../lib/util'

type Filtro = 'todas' | 'nao' | 'erradas'
type Aba = 'treinar' | 'cadastrar' | 'importar'

export default function Questoes() {
  const [aba, setAba] = useState<Aba>('treinar')
  return (
    <>
      <Cabecalho
        titulo="Banco de questões"
        sub="Treine por matéria e tópico. Cada resposta alimenta o ciclo, a projeção de nota e a avaliação pela banca."
        acoes={
          <div className="tabs">
            {(['treinar', 'cadastrar', 'importar'] as Aba[]).map((a) => (
              <button key={a} className={aba === a ? 'tab on' : 'tab'} onClick={() => setAba(a)}>
                {a === 'treinar' ? 'Treinar' : a === 'cadastrar' ? 'Cadastrar' : 'Importar'}
              </button>
            ))}
          </div>
        }
      />
      {aba === 'treinar' && <Treinar />}
      {aba === 'cadastrar' && <Cadastrar />}
      {aba === 'importar' && <Importar />}
    </>
  )
}

function Treinar() {
  const { concurso, questoes } = useEstudo()
  const respostas = useTable<RespostaRow>('respostas')
  const flash = useTable<FlashcardRow>('flashcards')
  const [params] = useSearchParams()
  const [disc, setDisc] = useState(params.get('disc') ?? '')
  const [top, setTop] = useState(params.get('topico') ?? '')
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [semente, setSemente] = useState(0)
  const [idx, setIdx] = useState(0)
  const [sessao, setSessao] = useState({ certas: 0, total: 0 })
  const [flashOk, setFlashOk] = useState<string | null>(null)

  const idsConcurso = new Set(concurso.disciplinas.map((d) => d.id))
  const fila = useMemo(() => {
    const respondidas = new Set(respostas.rows.map((r) => r.questao_id))
    const ultimaPorQuestao = new Map<string, boolean>()
    for (const r of respostas.rows) ultimaPorQuestao.set(r.questao_id, r.correta)
    const base = questoes.filter(
      (q) =>
        idsConcurso.has(q.disciplinaId) &&
        (!disc || q.disciplinaId === disc) &&
        (!top || q.topicoId === top) &&
        (filtro === 'todas' || (filtro === 'nao' ? !respondidas.has(q.id) : ultimaPorQuestao.get(q.id) === false)),
    )
    return embaralhar(base)
    // a fila só é refeita quando os filtros mudam (semente), não a cada resposta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questoes, disc, top, filtro, semente, respostas.loading])

  const q = fila[idx]
  const d = concurso.disciplinas.find((x) => x.id === disc)

  function aplicar(fn: () => void) {
    fn()
    setIdx(0)
    setSemente((s) => s + 1)
  }

  return (
    <>
      <section className="card filtros">
        <label>
          Matéria
          <select value={disc} onChange={(e) => aplicar(() => { setDisc(e.target.value); setTop('') })}>
            <option value="">Todas</option>
            {concurso.disciplinas.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
          </select>
        </label>
        <label>
          Tópico
          <select value={top} onChange={(e) => aplicar(() => setTop(e.target.value))} disabled={!d}>
            <option value="">Todos</option>
            {d?.topicos.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
          </select>
        </label>
        <label>
          Mostrar
          <select value={filtro} onChange={(e) => aplicar(() => setFiltro(e.target.value as Filtro))}>
            <option value="todas">Todas</option>
            <option value="nao">Não respondidas</option>
            <option value="erradas">Que errei (caderno de erros)</option>
          </select>
        </label>
        <div className="placar">
          <span className="muted small">Nesta sessão</span>
          <strong className={corTaxa(sessao.total ? sessao.certas / sessao.total : null)}>
            {sessao.certas}/{sessao.total} {sessao.total ? `(${pct(sessao.certas / sessao.total)})` : ''}
          </strong>
        </div>
      </section>
      <Erro msg={respostas.erro} />

      {!q ? (
        <div className="card vazio">
          <p>{fila.length === 0 ? 'Nenhuma questão com esses filtros.' : 'Você chegou ao fim desta lista.'}</p>
          <p className="muted small">Cadastre ou importe questões para ampliar o banco desta matéria.</p>
          <button className="btn" onClick={() => aplicar(() => {})}>Recomeçar</button>
        </div>
      ) : (
        <>
          <p className="muted small">Questão {idx + 1} de {fila.length}</p>
          <QuestaoCard
            q={q}
            modo="treino"
            onResponder={async (marcada, correta, segundos) => {
              setSessao((s) => ({ certas: s.certas + (correta ? 1 : 0), total: s.total + 1 }))
              await respostas.add({
                questao_id: q.id,
                disciplina_id: q.disciplinaId,
                topico_id: q.topicoId ?? null,
                banca_id: q.bancaId,
                marcada,
                correta,
                segundos,
                origem: 'treino',
              })
            }}
            onProxima={() => { setIdx(idx + 1); setFlashOk(null) }}
          />
          <div className="q-extra">
            <button
              className="btn small"
              onClick={async () => {
                const alt = q.alternativas?.[q.gabarito as Letra]
                await flash.add({
                  disciplina_id: q.disciplinaId,
                  frente: q.enunciado,
                  verso: `${q.gabarito}${alt ? ') ' + alt : ''}\n\n${q.comentario}`,
                  intervalo: 0,
                  facilidade: 2.5,
                  repeticoes: 0,
                  vence_em: hoje(),
                })
                setFlashOk(q.id)
              }}
              disabled={flashOk === q.id}
            >
              {flashOk === q.id ? 'Flashcard criado' : 'Virar flashcard'}
            </button>
          </div>
        </>
      )}
    </>
  )
}

const VAZIA = { A: '', B: '', C: '', D: '', E: '' }

function Cadastrar() {
  const { concurso, banca, questoesUsuario } = useEstudo()
  const [disc, setDisc] = useState(concurso.disciplinas[0].id)
  const [top, setTop] = useState('')
  const [bancaId, setBancaId] = useState(banca.id)
  const [enunciado, setEnunciado] = useState('')
  const [alts, setAlts] = useState<Record<Letra, string>>(VAZIA)
  const [gabarito, setGabarito] = useState<string>('A')
  const [comentario, setComentario] = useState('')
  const [fonte, setFonte] = useState('')
  const [assunto, setAssunto] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const b = BANCAS.find((x) => x.id === bancaId)!
  const d = concurso.disciplinas.find((x) => x.id === disc)
  const letras = (['A', 'B', 'C', 'D', 'E'] as Letra[]).slice(0, b.formato === 'multipla' ? b.alternativas : 0)

  async function salvar() {
    if (!enunciado.trim()) return setMsg('Escreva o enunciado.')
    if (b.formato === 'multipla' && letras.some((l) => !alts[l].trim())) return setMsg('Preencha todas as alternativas.')
    await questoesUsuario.add({
      disciplina_id: disc,
      topico_id: top || null,
      banca_id: bancaId,
      tipo: b.formato,
      enunciado: enunciado.trim(),
      alternativas: b.formato === 'multipla' ? Object.fromEntries(letras.map((l) => [l, alts[l].trim()])) : null,
      gabarito,
      comentario: comentario.trim(),
      fonte: fonte.trim() || null,
      assunto: assunto.trim() || null,
    })
    setEnunciado('')
    setAlts(VAZIA)
    setComentario('')
    setMsg('Questão salva no seu banco.')
  }

  return (
    <section className="card">
      <div className="form-grid">
        <label>Matéria
          <select value={disc} onChange={(e) => { setDisc(e.target.value); setTop('') }}>
            {concurso.disciplinas.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
          </select>
        </label>
        <label>Tópico
          <select value={top} onChange={(e) => setTop(e.target.value)}>
            <option value="">–</option>
            {d?.topicos.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
          </select>
        </label>
        <label>Banca
          <select value={bancaId} onChange={(e) => { setBancaId(e.target.value); setGabarito(BANCAS.find((x) => x.id === e.target.value)?.formato === 'certo_errado' ? 'C' : 'A') }}>
            {BANCAS.map((x) => <option key={x.id} value={x.id}>{x.sigla}</option>)}
          </select>
        </label>
        <label>Fonte (prova, ano)
          <input value={fonte} onChange={(e) => setFonte(e.target.value)} placeholder="Ex.: FCC 2023, DETRAN-XX" />
        </label>
      </div>
      <label className="full">Assunto específico (opcional, ajuda na busca)
        <input value={assunto} onChange={(e) => setAssunto(e.target.value)} placeholder="Ex.: Suspensão do direito de dirigir por pontos (art. 261 CTB)" />
      </label>
      <label className="full">Enunciado
        <textarea rows={4} value={enunciado} onChange={(e) => setEnunciado(e.target.value)} />
      </label>
      {letras.map((l) => (
        <label key={l} className="full alt-input">
          <span>{l})</span>
          <input value={alts[l]} onChange={(e) => setAlts({ ...alts, [l]: e.target.value })} />
        </label>
      ))}
      <div className="form-grid">
        <label>Gabarito
          <select value={gabarito} onChange={(e) => setGabarito(e.target.value)}>
            {(b.formato === 'multipla' ? letras : ['C', 'E']).map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
      </div>
      <label className="full">Comentário / fundamento
        <textarea rows={3} value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Artigo de lei, regra gramatical, raciocínio..." />
      </label>
      <button className="btn primary" onClick={salvar}>Salvar questão</button>
      {msg && <p className="aviso">{msg}</p>}
      <p className="muted small">Você tem {questoesUsuario.rows.length} questões próprias cadastradas.</p>
    </section>
  )
}

const EXEMPLO = `[
  {
    "disciplina": "ctb",
    "topico": "ctb-9",
    "assunto": "Infrações gravíssimas: art. 165 CTB",
    "banca": "fcc",
    "enunciado": "Texto da questão...",
    "alternativas": { "A": "...", "B": "...", "C": "...", "D": "...", "E": "..." },
    "gabarito": "C",
    "comentario": "Art. X do CTB...",
    "fonte": "FCC 2018"
  }
]`

function Importar() {
  const { concurso, questoesUsuario } = useEstudo()
  const [texto, setTexto] = useState('')
  const [msg, setMsg] = useState<string | null>(null)

  async function importar() {
    try {
      const arr = JSON.parse(texto) as Record<string, unknown>[]
      if (!Array.isArray(arr)) throw new Error('O conteúdo precisa ser uma lista [ ... ].')
      const discIds = new Set(concurso.disciplinas.map((d) => d.id))
      const linhas: Omit<QuestaoUsuarioRow, 'id' | 'user_id' | 'created_at'>[] = []
      const erros: string[] = []
      arr.forEach((o, i) => {
        const disciplina = String(o.disciplina ?? '')
        const gabarito = String(o.gabarito ?? '').toUpperCase()
        const alternativas = (o.alternativas ?? null) as QuestaoUsuarioRow['alternativas']
        const tipo = alternativas ? 'multipla' : 'certo_errado'
        if (!discIds.has(disciplina)) return erros.push(`item ${i + 1}: disciplina "${disciplina}" não existe`)
        if (!o.enunciado) return erros.push(`item ${i + 1}: sem enunciado`)
        if (!gabarito) return erros.push(`item ${i + 1}: sem gabarito`)
        linhas.push({
          disciplina_id: disciplina,
          topico_id: o.topico ? String(o.topico) : null,
          banca_id: String(o.banca ?? concurso.bancaId),
          tipo,
          enunciado: String(o.enunciado),
          alternativas,
          gabarito,
          comentario: String(o.comentario ?? ''),
          fonte: o.fonte ? String(o.fonte) : null,
          assunto: o.assunto ? String(o.assunto) : null,
        })
      })
      if (linhas.length) await questoesUsuario.addMany(linhas)
      setMsg(`${linhas.length} questões importadas.${erros.length ? ' Ignoradas: ' + erros.join('; ') : ''}`)
      if (linhas.length) setTexto('')
    } catch (e) {
      setMsg('Não consegui ler o JSON: ' + (e instanceof Error ? e.message : String(e)))
    }
  }

  return (
    <section className="card">
      <p>
        Cole uma lista em JSON. Use os códigos de matéria e tópico abaixo. Para itens Certo/Errado (Cebraspe), omita "alternativas" e use gabarito "C" ou "E".
      </p>
      <textarea rows={12} className="mono full" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={EXEMPLO} />
      <button className="btn primary" onClick={importar} disabled={!texto.trim()}>Importar</button>
      {msg && <p className="aviso">{msg}</p>}
      <details>
        <summary>Códigos de matérias e tópicos</summary>
        {concurso.disciplinas.map((d) => (
          <div key={d.id} className="codigos">
            <strong>{d.id}</strong> {d.nome}
            <ul>
              {d.topicos.map((t) => <li key={t.id}><code>{t.id}</code> {t.nome}</li>)}
            </ul>
          </div>
        ))}
      </details>
    </section>
  )
}
