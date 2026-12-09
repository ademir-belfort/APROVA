// Contexto central: plano do usuário, concurso alvo, banca e banco de questões.
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useTable } from '../lib/useTable'
import { concursoPorId } from '../data/concursos'
import { bancaPorId } from '../data/bancas'
import { QUESTOES } from '../data/questoes'
import type { Banca, Concurso, PlanoRow, Questao, QuestaoUsuarioRow } from '../lib/types'

export const PLANO_PADRAO: Omit<PlanoRow, 'id' | 'user_id' | 'created_at'> = {
  concurso_id: 'detran-ma-2027-analista',
  horas_semana: 15,
  dias_semana: [1, 2, 3, 4, 5, 6],
  niveis: {},
  ciclo_inicio: new Date().toISOString(),
}

interface EstudoCtx {
  plano: PlanoRow | null
  planoPadrao: typeof PLANO_PADRAO
  salvarPlano: (p: Partial<PlanoRow>) => Promise<void>
  concurso: Concurso
  banca: Banca
  questoes: Questao[]
  questoesUsuario: ReturnType<typeof useTable<QuestaoUsuarioRow>>
  carregando: boolean
}

const Ctx = createContext<EstudoCtx | null>(null)

export function useEstudo() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useEstudo fora do provider')
  return c
}

export function EstudoProvider({ children }: { children: ReactNode }) {
  const planos = useTable<PlanoRow>('planos')
  const questoesUsuario = useTable<QuestaoUsuarioRow>('questoes_usuario')
  const plano = planos.rows[0] ?? null
  const concurso = concursoPorId(plano?.concurso_id ?? PLANO_PADRAO.concurso_id)
  const banca = bancaPorId(concurso.bancaId)

  const questoes = useMemo<Questao[]>(() => {
    const doUsuario: Questao[] = questoesUsuario.rows.map((q) => ({
      id: q.id,
      disciplinaId: q.disciplina_id,
      topicoId: q.topico_id ?? undefined,
      bancaId: q.banca_id,
      tipo: q.tipo,
      enunciado: q.enunciado,
      alternativas: q.alternativas ?? undefined,
      gabarito: q.gabarito as Questao['gabarito'],
      comentario: q.comentario,
      fonte: q.fonte ?? 'Cadastrada por você',
      assunto: q.assunto ?? undefined,
    }))
    return [...QUESTOES, ...doUsuario]
  }, [questoesUsuario.rows])

  async function salvarPlano(p: Partial<PlanoRow>) {
    if (plano) await planos.patch(plano.id, p)
    else await planos.add({ ...PLANO_PADRAO, ...p })
  }

  return (
    <Ctx.Provider
      value={{
        plano,
        planoPadrao: PLANO_PADRAO,
        salvarPlano,
        concurso,
        banca,
        questoes,
        questoesUsuario,
        carregando: planos.loading,
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

/** Plano efetivo (o salvo ou o padrão, para quem ainda não configurou) */
export function usePlanoEfetivo(): PlanoRow {
  const { plano, planoPadrao } = useEstudo()
  return plano ?? ({ id: 'padrao', ...planoPadrao } as PlanoRow)
}
