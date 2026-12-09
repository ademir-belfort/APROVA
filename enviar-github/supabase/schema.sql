-- Plataforma de Concursos: schema do Supabase
-- Rode no SQL Editor do seu projeto Supabase (uma vez).
-- Cada tabela guarda dados de um usuário; o RLS garante que cada um só vê os próprios.

create extension if not exists "pgcrypto";

-- Plano de estudos (concurso alvo, horas, níveis por disciplina, início do ciclo)
create table if not exists public.planos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  concurso_id text not null,
  horas_semana numeric not null default 15,
  dias_semana int[] not null default '{1,2,3,4,5,6}',
  niveis jsonb not null default '{}'::jsonb,
  ciclo_inicio timestamptz not null default now()
);

-- Sessões de estudo (horas líquidas)
create table if not exists public.sessoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  disciplina_id text not null,
  topico_id text,
  minutos int not null check (minutos > 0),
  data date not null default current_date,
  tipo text not null default 'teoria' check (tipo in ('teoria','questoes','revisao','simulado')),
  nota text
);

-- Edital verticalizado: tópicos estudados
create table if not exists public.topicos_status (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  topico_id text not null,
  disciplina_id text not null,
  status text not null check (status in ('estudado','dominado')),
  estudado_em date not null default current_date,
  unique (user_id, topico_id)
);

-- Revisões programadas de tópicos (24h, 7 dias, 30 dias)
create table if not exists public.revisoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  topico_id text not null,
  disciplina_id text not null,
  etapa int not null,
  vence_em date not null,
  feita boolean not null default false
);

-- Respostas de questões (treino e simulado)
create table if not exists public.respostas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  questao_id text not null,
  disciplina_id text not null,
  topico_id text,
  banca_id text not null,
  marcada text not null,
  correta boolean not null,
  segundos int not null default 0,
  origem text not null default 'treino' check (origem in ('treino','simulado'))
);

-- Flashcards com repetição espaçada (SM-2 simplificado)
create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  disciplina_id text not null,
  frente text not null,
  verso text not null,
  intervalo int not null default 0,
  facilidade numeric not null default 2.5,
  repeticoes int not null default 0,
  vence_em date not null default current_date
);

-- Simulados no formato da banca
create table if not exists public.simulados (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  concurso_id text not null,
  banca_id text not null,
  nota numeric not null,
  habilitado boolean not null,
  duracao_seg int not null default 0,
  detalhes jsonb not null default '{}'::jsonb
);

-- Redações autoavaliadas pelos critérios da banca
create table if not exists public.redacoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  banca_id text not null,
  tema text not null,
  texto text not null,
  notas jsonb not null default '{}'::jsonb,
  total numeric not null default 0
);

-- Questões cadastradas ou importadas pelo usuário
create table if not exists public.questoes_usuario (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  disciplina_id text not null,
  topico_id text,
  banca_id text not null,
  tipo text not null default 'multipla' check (tipo in ('multipla','certo_errado')),
  enunciado text not null,
  alternativas jsonb,
  gabarito text not null,
  comentario text not null default '',
  fonte text
);

-- Índices úteis
create index if not exists idx_respostas_user on public.respostas(user_id, disciplina_id);
create index if not exists idx_sessoes_user on public.sessoes(user_id, data);
create index if not exists idx_revisoes_user on public.revisoes(user_id, vence_em) where not feita;
create index if not exists idx_flash_user on public.flashcards(user_id, vence_em);

-- RLS: cada usuário acessa só as próprias linhas
do $$
declare t text;
begin
  foreach t in array array['planos','sessoes','topicos_status','revisoes','respostas','flashcards','simulados','redacoes','questoes_usuario']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "dono_select" on public.%I', t);
    execute format('drop policy if exists "dono_insert" on public.%I', t);
    execute format('drop policy if exists "dono_update" on public.%I', t);
    execute format('drop policy if exists "dono_delete" on public.%I', t);
    execute format('create policy "dono_select" on public.%I for select to authenticated using (user_id = auth.uid())', t);
    execute format('create policy "dono_insert" on public.%I for insert to authenticated with check (user_id = auth.uid())', t);
    execute format('create policy "dono_update" on public.%I for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
    execute format('create policy "dono_delete" on public.%I for delete to authenticated using (user_id = auth.uid())', t);
  end loop;
end $$;

-- ===== v2: materiais por tópico (links de videoaulas, PDFs, anotações) =====
create table if not exists public.materiais (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  topico_id text not null,
  tipo text not null check (tipo in ('link','nota')),
  titulo text not null,
  url text,
  texto text
);
alter table public.materiais enable row level security;
drop policy if exists "dono_select" on public.materiais;
drop policy if exists "dono_insert" on public.materiais;
drop policy if exists "dono_update" on public.materiais;
drop policy if exists "dono_delete" on public.materiais;
create policy "dono_select" on public.materiais for select to authenticated using (user_id = auth.uid());
create policy "dono_insert" on public.materiais for insert to authenticated with check (user_id = auth.uid());
create policy "dono_update" on public.materiais for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "dono_delete" on public.materiais for delete to authenticated using (user_id = auth.uid());

-- ===== v2: assunto específico nas questões cadastradas =====
alter table public.questoes_usuario add column if not exists assunto text;
