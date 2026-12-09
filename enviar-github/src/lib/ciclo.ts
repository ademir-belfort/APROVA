// Ciclo de estudos: distribui as horas da semana pelas disciplinas
// conforme peso no edital, nível declarado e desempenho nas questões.
import type { Concurso, PlanoRow, RespostaRow, SessaoRow } from './types'

const FATOR_NIVEL: Record<number, number> = { 1: 1.5, 2: 1.25, 3: 1, 4: 0.8, 5: 0.6 }

export interface BlocoCiclo {
  disciplinaId: string
  metaMin: number
  feitoMin: number
  prioridade: number
}

export function montarCiclo(concurso: Concurso, plano: PlanoRow, respostas: RespostaRow[], sessoes: SessaoRow[]): BlocoCiclo[] {
  const prioridades = concurso.disciplinas.map((d) => {
    let p = d.questoes * d.peso * (FATOR_NIVEL[plano.niveis[d.id] ?? 3] ?? 1)
    const rs = respostas.filter((r) => r.disciplina_id === d.id).slice(-40)
    if (rs.length >= 10) {
      const taxa = rs.filter((r) => r.correta).length / rs.length
      // abaixo de 70% ganha mais tempo, acima perde um pouco
      p *= Math.min(1.6, Math.max(0.7, 1 + (0.7 - taxa)))
    }
    return { d, p }
  })
  const soma = prioridades.reduce((s, x) => s + x.p, 0) || 1
  const totalMin = plano.horas_semana * 60
  const inicio = plano.ciclo_inicio.slice(0, 10)

  return prioridades
    .map(({ d, p }) => {
      // arredonda para blocos de 30 min, mínimo 30
      const meta = Math.max(30, Math.round(((p / soma) * totalMin) / 30) * 30)
      const feito = sessoes.filter((s) => s.disciplina_id === d.id && s.data >= inicio).reduce((s, x) => s + x.minutos, 0)
      return { disciplinaId: d.id, metaMin: meta, feitoMin: feito, prioridade: p / soma }
    })
    .sort((a, b) => b.prioridade - a.prioridade)
}

/** Ordem de estudo intercalando gerais e específicas para não cansar */
export function ordemIntercalada(concurso: Concurso, blocos: BlocoCiclo[]) {
  const esp = blocos.filter((b) => concurso.disciplinas.find((d) => d.id === b.disciplinaId)?.grupo === 'especificos')
  const ger = blocos.filter((b) => concurso.disciplinas.find((d) => d.id === b.disciplinaId)?.grupo === 'gerais')
  const out: BlocoCiclo[] = []
  for (let i = 0; i < Math.max(esp.length, ger.length); i++) {
    if (esp[i]) out.push(esp[i])
    if (ger[i]) out.push(ger[i])
  }
  return out
}

/** Próximo bloco: a disciplina com maior fração da meta ainda pendente, na ordem do ciclo */
export function proximoBloco(blocos: BlocoCiclo[]) {
  return blocos.find((b) => b.feitoMin < b.metaMin) ?? null
}
