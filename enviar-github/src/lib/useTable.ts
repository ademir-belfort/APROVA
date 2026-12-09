import { useCallback, useEffect, useState } from 'react'
import * as db from './db'
import type { BaseRow, TableName } from './types'

/** Carrega uma tabela do usuário e expõe operações que já atualizam o estado */
export function useTable<T extends BaseRow>(t: TableName) {
  const [rows, setRows] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  const reload = useCallback(async () => {
    try {
      setRows(await db.list<T>(t))
      setErro(null)
    } catch (e) {
      setErro(e instanceof Error ? e.message : String(e))
    } finally {
      setLoading(false)
    }
  }, [t])

  useEffect(() => {
    reload()
  }, [reload])

  const add = useCallback(
    async (row: Omit<T, 'id' | 'user_id' | 'created_at'>) => {
      const nova = await db.insert<T>(t, row)
      setRows((r) => [...r, nova])
      return nova
    },
    [t],
  )

  const addMany = useCallback(
    async (novas: Omit<T, 'id' | 'user_id' | 'created_at'>[]) => {
      const criadas = await db.insertMany<T>(t, novas)
      setRows((r) => [...r, ...criadas])
      return criadas
    },
    [t],
  )

  const patch = useCallback(
    async (id: string, p: Partial<T>) => {
      await db.update<T>(t, id, p)
      setRows((r) => r.map((x) => (x.id === id ? { ...x, ...p } : x)))
    },
    [t],
  )

  const del = useCallback(
    async (id: string) => {
      await db.remove(t, id)
      setRows((r) => r.filter((x) => x.id !== id))
    },
    [t],
  )

  return { rows, loading, erro, reload, add, addMany, patch, del }
}
