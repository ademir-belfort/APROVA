// Avaliação conforme a banca: nota de simulado, projeção e retorno por disciplina.
import type { Banca, Concurso, RespostaRow } from './types'

export interface ResultadoDisciplina {
  disciplinaId: string
  certas: number
  erradas: number
  brancos: number
  total: number
}

/**
 * Nota na escala 0 a 10 seguindo a regra da banca.
 * FCC: soma ponderada dos acertos (gerais peso 1, específicas peso 2) sobre o máximo possível.
 * Cebraspe: cada errada anula uma certa (líquido não fica negativo por disciplina).
 */
export function notaBanca(concurso: Concurso, banca: Banca, res: ResultadoDisciplina[]) {
  let obtido = 0
  let maximo = 0
  for (const r of res) {
    const d = concurso.disciplinas.find((x) => x.id === r.disciplinaId)
    const peso = d?.peso ?? 1
    const liquido = Math.max(0, r.certas - banca.penalidadeErro * r.erradas)
    obtido += liquido * peso
    maximo += r.total * peso
  }
  return maximo > 0 ? (obtido / maximo) * 10 : 0
}

export interface Estatistica {
  disciplinaId: string
  respondidas: number
  certas: number
  taxa: number | null
}

export function estatisticasPorDisciplina(concurso: Concurso, respostas: RespostaRow[]): Estatistica[] {
  return concurso.disciplinas.map((d) => {
    const rs = respostas.filter((r) => r.disciplina_id === d.id)
    const certas = rs.filter((r) => r.correta).length
    return { disciplinaId: d.id, respondidas: rs.length, certas, taxa: rs.length ? certas / rs.length : null }
  })
}

/**
 * Projeção da nota na prova real: aplica a taxa de acerto de cada disciplina
 * (das últimas respostas) à distribuição de questões do edital.
 * Disciplinas sem respostas entram com taxa de chute (1/alternativas).
 */
export function projecao(concurso: Concurso, banca: Banca, respostas: RespostaRow[], ultimas = 40) {
  const chute = banca.formato === 'multipla' ? 1 / banca.alternativas : 0
  const detalhes = concurso.disciplinas.map((d) => {
    const rs = respostas.filter((r) => r.disciplina_id === d.id).slice(-ultimas)
    const taxa = rs.length >= 5 ? rs.filter((r) => r.correta).length / rs.length : null
    return { d, taxa, usada: taxa ?? chute, amostra: rs.length }
  })
  const res: ResultadoDisciplina[] = detalhes.map(({ d, usada }) => {
    const certas = usada * d.questoes
    // Na FCC não há penalidade; na Cebraspe assume que o candidato responde tudo
    return { disciplinaId: d.id, certas, erradas: d.questoes - certas, brancos: 0, total: d.questoes }
  })
  const nota = notaBanca(concurso, banca, res)
  const confiavel = detalhes.filter((x) => x.taxa !== null).length
  return { nota, detalhes, confiavel, habilitado: nota >= concurso.notaMinima }
}

/**
 * Retorno marginal: quanto a nota sobe se a disciplina passar a acertar +10 pontos percentuais.
 * Ajuda a decidir onde investir o tempo.
 */
export function retornoPorDisciplina(concurso: Concurso) {
  const maximo = concurso.disciplinas.reduce((s, d) => s + d.questoes * d.peso, 0)
  return concurso.disciplinas.map((d) => ({
    disciplinaId: d.id,
    ganhoPor10pp: maximo ? ((d.questoes * d.peso * 0.1) / maximo) * 10 : 0,
    valorQuestao: maximo ? (d.peso / maximo) * 10 : 0,
  }))
}
