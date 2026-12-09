import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AuthCtx {
  session: Session | null
  pronto: boolean
  sair: () => Promise<void>
}

const Ctx = createContext<AuthCtx>({ session: null, pronto: false, sair: async () => {} })
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [pronto, setPronto] = useState(!supabase)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setPronto(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const sair = async () => {
    await supabase?.auth.signOut()
  }

  return <Ctx.Provider value={{ session, pronto, sair }}>{children}</Ctx.Provider>
}

export function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [modo, setModo] = useState<'entrar' | 'criar'>('entrar')
  const [msg, setMsg] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (!supabase) return
    setCarregando(true)
    setMsg(null)
    const { error } =
      modo === 'entrar'
        ? await supabase.auth.signInWithPassword({ email, password: senha })
        : await supabase.auth.signUp({ email, password: senha })
    setCarregando(false)
    if (error) setMsg(error.message)
    else if (modo === 'criar') setMsg('Conta criada. Se a confirmação por e-mail estiver ativa no Supabase, confirme pelo link e depois entre.')
  }

  return (
    <div className="login">
      <form className="card login-card" onSubmit={enviar}>
        <div className="brand big">
          <span className="brand-mark">A</span>
          <div>
            <strong>Aprova</strong>
            <small>plataforma de concursos</small>
          </div>
        </div>
        <label>
          E-mail
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label>
          Senha
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required minLength={6} autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'} />
        </label>
        <button className="btn primary" disabled={carregando}>
          {carregando ? 'Aguarde...' : modo === 'entrar' ? 'Entrar' : 'Criar conta'}
        </button>
        <button type="button" className="btn link" onClick={() => setModo(modo === 'entrar' ? 'criar' : 'entrar')}>
          {modo === 'entrar' ? 'Ainda não tenho conta' : 'Já tenho conta'}
        </button>
        {msg && <p className="aviso">{msg}</p>}
      </form>
    </div>
  )
}
