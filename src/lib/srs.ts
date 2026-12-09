// Repetição espaçada: SM-2 simplificado para flashcards e etapas fixas para tópicos.
import type { FlashcardRow } from './types'
import { hoje, somarDias } from './util'

export type Avaliacao = 0 | 1 | 2 | 3 // Errei, Difícil, Bom, Fácil

export function proximaRevisao(card: Pick<FlashcardRow, 'intervalo' | 'facilidade' | 'repeticoes'>, nota: Avaliacao) {
  let { intervalo, facilidade, repeticoes } = card
  if (nota === 0) {
    repeticoes = 0
    intervalo = 1
  } else {
    repeticoes += 1
    if (repeticoes === 1) intervalo = nota === 3 ? 3 : 1
    else if (repeticoes === 2) intervalo = nota === 1 ? 3 : 6
    else intervalo = Math.round(intervalo * facilidade * (nota === 1 ? 0.8 : nota === 3 ? 1.3 : 1))
  }
  const q = [1, 3, 4, 5][nota]
  facilidade = Math.max(1.3, facilidade + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)))
  return { intervalo, facilidade: Number(facilidade.toFixed(2)), repeticoes, vence_em: somarDias(hoje(), intervalo) }
}

/** Etapas de revisão de um tópico estudado: 24h, 7 dias e 30 dias */
export const ETAPAS_TOPICO = [1, 7, 30]
