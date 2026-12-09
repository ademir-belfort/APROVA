// Assunto de cada questão e termos de busca para pesquisar o conteúdo na internet.
import type { Questao } from './types'
import { disciplinaPorId, topicoPorId } from '../data/concursos'

const LEI_POR_DISCIPLINA: Record<string, string> = {
  ctb: 'CTB Lei 9.503/1997',
  contran: 'CTB resolução CONTRAN',
  licitacoes: 'Lei 14.133/2021',
}

/** Primeira referência legal citada no comentário, ex.: "art. 261" ou "Res. CONTRAN 918/2022" */
function referencia(q: Questao): string | null {
  const c = q.comentario
  const res = c.match(/Res(?:olução|\.)\s*(?:CONTRAN\s*)?(?:nº\s*)?[\d.]+\/\d{4}/i)
  if (res) return res[0].replace(/^Res\./i, 'Resolução')
  const art = c.match(/[Aa]rts?\.\s*\d+(?:-[A-Z])?(?:,\s*§\s*\d+º?)?(?:,\s*[IVXL]+)?/)
  const lei = c.match(/Lei(?: federal)?\s*(?:nº\s*)?[\d.]+\/\d{4}|LGPD|\bCF\b|Constitui[cç][aã]o|Súmula \d+ do STF/i)
  if (art && lei) return `${art[0]} ${lei[0]}`
  if (art) return art[0]
  if (lei) return lei[0]
  return null
}

export function assuntoDe(q: Questao) {
  const disc = disciplinaPorId(q.disciplinaId)
  const top = topicoPorId(q.topicoId)
  const ref = referencia(q)
  return {
    materia: disc?.nome ?? q.disciplinaId,
    topico: q.assunto ?? top?.nome ?? 'Assunto geral',
    referencia: ref,
  }
}

export function buscaUrl(q: Questao) {
  const a = assuntoDe(q)
  let termos = `${a.topico}`
  if (a.referencia) termos += ` ${a.referencia}`
  const lei = LEI_POR_DISCIPLINA[q.disciplinaId]
  if (lei && !/CTB|14\.133|Resolução/i.test(termos)) termos += ` ${lei}`
  if (q.disciplinaId === 'direito' && a.referencia && !/Lei|CF|Constitui|Súmula/i.test(a.referencia)) termos += ' Constituição Federal'
  if (!lei && !a.referencia) termos += ` ${a.materia}`
  termos += ' concurso'
  return `https://www.google.com/search?q=${encodeURIComponent(termos)}`
}
