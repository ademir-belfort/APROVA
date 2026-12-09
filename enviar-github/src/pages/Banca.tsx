import { useMemo, useState } from 'react'
import { useEstudo } from '../app/Estudo'
import { useTable } from '../lib/useTable'
import type { RedacaoRow, RespostaRow } from '../lib/types'
import { Barra, Cabecalho, Erro, Kpi, corTaxa } from '../components/ui'
import { BANCAS } from '../data/bancas'
import { projecao, retornoPorDisciplina } from '../lib/scoring'
import { fmtData, pct } from '../lib/util'

const RITMO_MIN = 3.4

export default function BancaPage() {
  const { concurso, banca } = useEstudo()
  const respostas = useTable<RespostaRow>('respostas')
  const [ver, setVer] = useState(banca.id)
  const perfil = BANCAS.find((b) => b.id === ver)!
  const daBanca = respostas.rows.filter((r) => r.banca_id === banca.id)
  const proj = projecao(concurso, banca, daBanca)
  const retorno = retornoPorDisciplina(concurso)
  const tempos = daBanca.filter((r) => r.origem === 'treino' && r.segundos > 0)
  const tempoMedio = tempos.length ? tempos.reduce((a, r) => a + r.segundos, 0) / tempos.length / 60 : null

  // Prioridade = quanto falta para 70% × quanto cada ponto percentual vale na nota
  const prioridades = proj.detalhes
    .map(({ d, taxa, amostra }) => {
      const r = retorno.find((x) => x.disciplinaId === d.id)!
      const gap = Math.max(0, 0.7 - (taxa ?? 0.2))
      return { d, taxa, amostra, ...r, score: gap * r.ganhoPor10pp * 10 }
    })
    .sort((a, b) => b.score - a.score)

  // acerto necessário uniforme para atingir o corte
  const necessario = concurso.notaMinima / 10

  return (
    <>
      <Cabecalho
        titulo={`Avaliação pela banca: ${banca.sigla}`}
        sub={`Seu desempenho medido com as regras de correção da ${banca.nome} para ${concurso.cargo}.`}
      />
      <Erro msg={respostas.erro} />

      <section className="kpis">
        <Kpi
          titulo="Nota projetada"
          valor={proj.nota.toFixed(2)}
          tom={proj.confiavel ? (proj.habilitado ? 'ok' : 'ruim') : undefined}
          sub={`corte ${concurso.notaMinima} · ${proj.confiavel}/${concurso.disciplinas.length} matérias com 5+ respostas`}
        />
        <Kpi titulo="Acerto necessário" valor={pct(necessario)} sub="média ponderada para atingir o corte" />
        <Kpi
          titulo="Tempo por questão"
          valor={tempoMedio === null ? '–' : `${tempoMedio.toFixed(1)} min`}
          sub={`ritmo da prova: ${RITMO_MIN} min`}
          tom={tempoMedio === null ? undefined : tempoMedio <= RITMO_MIN ? 'ok' : 'alerta'}
        />
        <Kpi titulo="Questões no formato" valor={daBanca.length} sub={`respondidas no estilo ${banca.sigla}`} />
      </section>

      <section className="card">
        <h2>Onde investir seu tempo</h2>
        <p className="muted small">
          Ordenado pelo ganho de nota que falta capturar até 70% de acerto. Matérias sem respostas entram como 20% (chute em 5 alternativas).
        </p>
        <table className="tabela">
          <thead>
            <tr><th>Matéria</th><th>Acerto</th><th>Amostra</th><th>Cada questão vale</th><th>+10 pp de acerto =</th><th></th></tr>
          </thead>
          <tbody>
            {prioridades.map((p, i) => (
              <tr key={p.d.id}>
                <td>{i < 3 && p.score > 0 ? <span className="tag alerta">foco</span> : null} {p.d.nome}</td>
                <td className={`txt-${corTaxa(p.taxa) ?? ''}`}>{p.taxa === null ? 'sem dados' : pct(p.taxa)}</td>
                <td className="muted">{p.amostra}</td>
                <td>{p.valorQuestao.toFixed(3)} pt</td>
                <td>+{p.ganhoPor10pp.toFixed(2)} pt</td>
                <td style={{ minWidth: 120 }}><Barra valor={p.taxa ?? 0} meta={0.6} cor={corTaxa(p.taxa)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {tempoMedio !== null && tempoMedio > RITMO_MIN && (
          <p className="aviso">Você está levando {tempoMedio.toFixed(1)} min por questão. Na prova real sobra pouco tempo para a redação: treine blocos cronometrados no Simulado.</p>
        )}
      </section>

      <div className="grid2">
        <section className="card">
          <div className="linha-titulo">
            <h2>Perfil da banca</h2>
            <select value={ver} onChange={(e) => setVer(e.target.value)}>
              {BANCAS.map((b) => <option key={b.id} value={b.id}>{b.sigla}</option>)}
            </select>
          </div>
          <p className="muted small">
            {perfil.formato === 'multipla' ? `Múltipla escolha, ${perfil.alternativas} alternativas` : 'Certo ou Errado'} ·{' '}
            {perfil.penalidadeErro ? `${perfil.penalidadeErro} errada anula 1 certa` : 'erro não desconta'}
          </p>
          <h3>Como cobra</h3>
          <ul className="obs">{perfil.caracteristicas.map((c) => <li key={c}>{c}</li>)}</ul>
          <h3>Estratégia</h3>
          <ul className="obs">{perfil.dicas.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <Redacao />
      </div>
    </>
  )
}

const CONECTIVOS = ['além disso', 'portanto', 'contudo', 'entretanto', 'no entanto', 'dessa forma', 'assim', 'logo', 'todavia', 'por conseguinte', 'nesse sentido', 'ademais', 'visto que', 'uma vez que', 'embora', 'em suma', 'por fim', 'desse modo']
const EVITAR = ['eu acho', 'na minha opinião', 'tipo assim', 'né', 'a gente', 'com certeza', 'etc']

function Redacao() {
  const { concurso, banca } = useEstudo()
  const redacoes = useTable<RedacaoRow>('redacoes')
  const [tema, setTema] = useState('')
  const [texto, setTexto] = useState('')
  const [notas, setNotas] = useState<Record<string, number>>({})
  const cfg = concurso.redacao

  const analise = useMemo(() => {
    const limpo = texto.trim()
    const paragrafos = limpo ? limpo.split(/\n\s*\n|\n/).filter((p) => p.trim()).length : 0
    const palavras = limpo ? limpo.split(/\s+/).length : 0
    // folha de redação: ~11 palavras por linha manuscrita
    const linhas = Math.ceil(palavras / 11)
    const baixo = limpo.toLowerCase()
    const conectivos = CONECTIVOS.filter((c) => baixo.includes(c))
    const soPalavras = ` ${baixo.replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ')} `
    const evitar = EVITAR.filter((c) => soPalavras.includes(` ${c} `))
    const frases = limpo.split(/[.!?]+/).filter((f) => f.trim())
    const longas = frases.filter((f) => f.trim().split(/\s+/).length > 45).length
    return { paragrafos, palavras, linhas, conectivos, evitar, longas }
  }, [texto])

  const total = banca.criteriosRedacao.reduce((a, c) => a + (notas[c.id] ?? 0), 0)
  const foraLinhas = cfg && texto.trim() && (analise.linhas < cfg.linhasMin || analise.linhas > cfg.linhasMax)

  return (
    <section className="card">
      <h2>Redação {banca.sigla}</h2>
      {cfg && (
        <p className="muted small">
          {cfg.tipo}, {cfg.linhasMin} a {cfg.linhasMax} linhas, vale {cfg.pontos} pontos, mínimo {cfg.notaMinima}. Os critérios abaixo seguem o modelo usual da banca; confira o item de correção no edital.
        </p>
      )}
      <label className="full">Tema
        <input value={tema} onChange={(e) => setTema(e.target.value)} placeholder="Ex.: Os desafios para reduzir a violência no trânsito nas cidades brasileiras" />
      </label>
      <label className="full">Texto
        <textarea rows={10} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva ou cole sua redação. Separe os parágrafos com uma linha." />
      </label>
      {texto.trim() && (
        <ul className="checks">
          <li className={foraLinhas ? 'txt-ruim' : 'txt-ok'}>≈ {analise.linhas} linhas manuscritas ({analise.palavras} palavras){foraLinhas ? ' · fora do limite' : ''}</li>
          <li className={analise.paragrafos >= 4 ? 'txt-ok' : 'txt-alerta'}>{analise.paragrafos} parágrafos (ideal: 4 ou 5)</li>
          <li className={analise.conectivos.length >= 3 ? 'txt-ok' : 'txt-alerta'}>{analise.conectivos.length} conectivos: {analise.conectivos.join(', ') || 'nenhum'}</li>
          {analise.evitar.length > 0 && <li className="txt-ruim">Evite: {analise.evitar.join(', ')}</li>}
          {analise.longas > 0 && <li className="txt-alerta">{analise.longas} frase(s) com mais de 45 palavras: divida</li>}
        </ul>
      )}
      <h3>Autoavaliação</h3>
      {banca.criteriosRedacao.map((c) => (
        <label key={c.id} className="full criterio">
          <span><strong>{c.nome}</strong> <small className="muted">{c.descricao}</small></span>
          <span className="crit-linha">
            <input type="range" min={0} max={c.pontos} step={0.5} value={notas[c.id] ?? 0} onChange={(e) => setNotas({ ...notas, [c.id]: Number(e.target.value) })} />
            <strong>{(notas[c.id] ?? 0).toFixed(1)}/{c.pontos}</strong>
          </span>
        </label>
      ))}
      <div className="linha-titulo">
        <strong className={cfg && total >= cfg.notaMinima ? 'txt-ok' : 'txt-ruim'}>Total: {total.toFixed(1)} / {cfg?.pontos ?? 10}</strong>
        <button
          className="btn primary"
          disabled={!tema.trim() || !texto.trim()}
          onClick={async () => {
            await redacoes.add({ banca_id: banca.id, tema: tema.trim(), texto, notas, total })
            setTexto('')
            setTema('')
            setNotas({})
          }}
        >
          Salvar redação
        </button>
      </div>
      {redacoes.rows.length > 0 && (
        <>
          <h3>Histórico</h3>
          <ul className="lista-rev futuras">
            {[...redacoes.rows].reverse().slice(0, 8).map((r) => (
              <li key={r.id}>
                <span className="trunc">{r.tema}</span>
                <small className={cfg && r.total >= cfg.notaMinima ? 'txt-ok' : 'txt-ruim'}>{Number(r.total).toFixed(1)} · {fmtData(r.created_at ?? '')}</small>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
