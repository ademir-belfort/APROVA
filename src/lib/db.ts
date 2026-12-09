// Camada de dados genérica: Supabase quando configurado, localStorage no modo local.
import { supabase } from './supabase'
import type { BaseRow, TableName } from './types'

type NewRow<T> = Omit<T, 'id' | 'user_id' | 'created_at'>

const KEY = (t: TableName) => `concursos:${t}`

function lerLocal<T>(t: TableName): T[] {
  try {
    return JSON.parse(localStorage.getItem(KEY(t)) || '[]') as T[]
  } catch {
    return []
  }
}

function gravarLocal<T>(t: TableName, rows: T[]) {
  try {
    localStorage.setItem(KEY(t), JSON.stringify(rows))
  } catch (e) {
    console.error('Falha ao gravar no navegador', e)
  }
}

function uuid() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export async function list<T extends BaseRow>(t: TableName): Promise<T[]> {
  if (supabase) {
    const { data, error } = await supabase.from(t).select('*').order('created_at', { ascending: true })
    if (error) throw error
    return (data ?? []) as T[]
  }
  return lerLocal<T>(t)
}

export async function insert<T extends BaseRow>(t: TableName, row: NewRow<T>): Promise<T> {
  if (supabase) {
    const { data, error } = await supabase.from(t).insert(row as never).select().single()
    if (error) throw error
    return data as T
  }
  const nova = { ...row, id: uuid(), created_at: new Date().toISOString() } as unknown as T
  gravarLocal(t, [...lerLocal<T>(t), nova])
  return nova
}

export async function insertMany<T extends BaseRow>(t: TableName, rows: NewRow<T>[]): Promise<T[]> {
  if (rows.length === 0) return []
  if (supabase) {
    const { data, error } = await supabase.from(t).insert(rows as never).select()
    if (error) throw error
    return (data ?? []) as T[]
  }
  const agora = new Date().toISOString()
  const novas = rows.map((r) => ({ ...r, id: uuid(), created_at: agora }) as unknown as T)
  gravarLocal(t, [...lerLocal<T>(t), ...novas])
  return novas
}

export async function update<T extends BaseRow>(t: TableName, id: string, patch: Partial<T>): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from(t).update(patch as never).eq('id', id)
    if (error) throw error
    return
  }
  gravarLocal(
    t,
    lerLocal<T>(t).map((r) => (r.id === id ? { ...r, ...patch } : r)),
  )
}

export async function remove(t: TableName, id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from(t).delete().eq('id', id)
    if (error) throw error
    return
  }
  gravarLocal(
    t,
    lerLocal<BaseRow>(t).filter((r) => r.id !== id),
  )
}

/** Exporta todos os dados locais (backup ou migração para o Supabase) */
export function exportarLocal(tabelas: TableName[]): Record<string, unknown[]> {
  const out: Record<string, unknown[]> = {}
  for (const t of tabelas) out[t] = lerLocal(t)
  return out
}
