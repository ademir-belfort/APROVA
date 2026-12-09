// Tipos do domínio da plataforma

export type Letra = 'A' | 'B' | 'C' | 'D' | 'E'
export type CertoErrado = 'C' | 'E'

export interface CriterioRedacao {
  id: string
  nome: string
  pontos: number
  descricao: string
}

export interface Banca {
  id: string
  nome: string
  sigla: string
  /** multipla = alternativas A..E; certo_errado = julgamento de itens */
  formato: 'multipla' | 'certo_errado'
  alternativas: number
  /** Quantas certas uma errada anula (Cebraspe = 1, FCC = 0) */
  penalidadeErro: number
  caracteristicas: string[]
  dicas: string[]
  criteriosRedacao: CriterioRedacao[]
}

export interface Topico {
  id: string
  nome: string
}

export interface Disciplina {
  id: string
  nome: string
  grupo: 'gerais' | 'especificos'
  /** Questões desta disciplina na prova */
  questoes: number
  /** true quando o edital só informa o total do bloco */
  questoesEstimadas?: boolean
  peso: number
  topicos: Topico[]
}

export interface EventoCronograma {
  data: string // AAAA-MM-DD
  evento: string
}

export interface Concurso {
  id: string
  orgao: string
  cargo: string
  nivel: string
  bancaId: string
  dataProva: string
  duracaoMin: number
  /** Nota mínima na objetiva, escala 0 a 10 */
  notaMinima: number
  redacao?: { linhasMin: number; linhasMax: number; pontos: number; notaMinima: number; tipo: string }
  disciplinas: Disciplina[]
  cronograma: EventoCronograma[]
  fonte: string
  observacoes?: string[]
}

export interface Questao {
  id: string
  disciplinaId: string
  topicoId?: string
  bancaId: string
  /** 'multipla' usa alternativas; 'certo_errado' usa gabarito C ou E */
  tipo: 'multipla' | 'certo_errado'
  enunciado: string
  alternativas?: Partial<Record<Letra, string>>
  gabarito: Letra | CertoErrado
  comentario: string
  dificuldade?: 1 | 2 | 3
  fonte?: string
  /** Assunto específico (opcional); sem ele, usa o tópico do edital */
  assunto?: string
}

// ---- Linhas das tabelas do usuário (Supabase ou modo local) ----

export interface BaseRow {
  id: string
  user_id?: string
  created_at?: string
}

export interface PlanoRow extends BaseRow {
  concurso_id: string
  horas_semana: number
  dias_semana: number[] // 0=dom .. 6=sab
  niveis: Record<string, number> // disciplinaId -> 1..5
  ciclo_inicio: string // ISO
}

export interface SessaoRow extends BaseRow {
  disciplina_id: string
  topico_id: string | null
  minutos: number
  data: string // AAAA-MM-DD
  tipo: 'teoria' | 'questoes' | 'revisao' | 'simulado'
  nota: string | null
}

export interface TopicoStatusRow extends BaseRow {
  topico_id: string
  disciplina_id: string
  status: 'estudado' | 'dominado'
  estudado_em: string
}

export interface RevisaoRow extends BaseRow {
  topico_id: string
  disciplina_id: string
  etapa: number // dias: 1, 7, 30
  vence_em: string // AAAA-MM-DD
  feita: boolean
}

export interface RespostaRow extends BaseRow {
  questao_id: string
  disciplina_id: string
  topico_id: string | null
  banca_id: string
  marcada: string
  correta: boolean
  segundos: number
  origem: 'treino' | 'simulado'
}

export interface FlashcardRow extends BaseRow {
  disciplina_id: string
  frente: string
  verso: string
  intervalo: number
  facilidade: number
  repeticoes: number
  vence_em: string
}

export interface SimuladoRow extends BaseRow {
  concurso_id: string
  banca_id: string
  nota: number
  habilitado: boolean
  duracao_seg: number
  detalhes: {
    porDisciplina: { disciplinaId: string; certas: number; erradas: number; brancos: number; total: number }[]
    questoes: number
  }
}

export interface RedacaoRow extends BaseRow {
  banca_id: string
  tema: string
  texto: string
  notas: Record<string, number>
  total: number
}

export interface QuestaoUsuarioRow extends BaseRow {
  disciplina_id: string
  topico_id: string | null
  banca_id: string
  tipo: 'multipla' | 'certo_errado'
  enunciado: string
  alternativas: Partial<Record<Letra, string>> | null
  gabarito: string
  comentario: string
  fonte: string | null
  assunto?: string | null
}

export type TableName =
  | 'planos'
  | 'sessoes'
  | 'topicos_status'
  | 'revisoes'
  | 'respostas'
  | 'flashcards'
  | 'simulados'
  | 'redacoes'
  | 'questoes_usuario'
  | 'materiais'

export interface LeiRef {
  nome: string
  url: string
  artigos?: string
}

export interface Aula {
  topicoId: string
  /** Parágrafos de explicação */
  resumo: string[]
  /** Números, prazos e listas para decorar */
  decorar: string[]
  /** Como a banca tenta enganar */
  pegadinhas: string[]
  leis: LeiRef[]
}

export interface MaterialRow extends BaseRow {
  topico_id: string
  tipo: 'link' | 'nota'
  titulo: string
  url: string | null
  texto: string | null
}
