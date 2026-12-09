# Aprova: contexto do projeto

Plataforma pessoal de estudos para concursos públicos do Ademir. Alvo atual: **Analista de Trânsito do DETRAN-MA** (Concurso Unificado MA, Edital 02/2026, banca **FCC**, prova em **11/04/2027**). Depois, outros concursos.

## Stack
- React 19 + TypeScript + Vite 8 + React Router 7 (CSS puro em `src/index.css`, sem Tailwind)
- Supabase (auth por e-mail/senha + tabelas com RLS). Sem `.env.local`, roda em **modo local** (localStorage)
- Publicado no GitHub Pages (https://ademir-belfort.github.io/APROVA/): `npm run build:pages` gera `docs/` com caminhos relativos e rotas por hash, e o Pages serve a pasta `docs` do branch main. **Depois de qualquer mudança, rode `npm run build:pages` e suba a `docs/` junto.** A Vercel continua possível (`vercel.json`)
- Celular: menu inferior abaixo de 860 px, cabeçalho com dias para a prova, manifesto e ícones em `public/` (instala pela opção "Adicionar à tela inicial")
- `npm run build:arquivo` gera `dist-arquivo/index.html`, um arquivo único que abre com dois cliques (usa HashRouter quando o protocolo é `file:`)

## Estrutura
```
src/app/         Auth.tsx (login), Estudo.tsx (contexto: plano, concurso, banca, questões), Layout.tsx (menu)
src/components/  QuestaoCard.tsx, ui.tsx (Barra, Kpi, Cabecalho, Erro)
src/data/        concursos.ts (edital: disciplinas, pesos, tópicos, cronograma)
                 bancas.ts (FCC, Cebraspe, FGV: formato, penalidade, critérios de redação)
                 questoes.ts + questoes-extra.ts (157 questões originais estilo FCC)
                 aulas.ts (49 resumos por topicoId: 38 das específicas + 11 de Português)
src/lib/         db.ts (Supabase ou localStorage, API genérica list/insert/update/remove)
                 useTable.ts (hook por tabela), types.ts, ciclo.ts, scoring.ts (nota pela banca),
                 srs.ts (SM-2 e revisões 1/7/30 dias), assunto.ts (assunto + link de busca), util.ts
src/pages/       Painel, Ciclo, Edital, Aulas, Questoes, Revisao, Simulado, Banca
supabase/schema.sql  10 tabelas com RLS (idempotente; rodar de novo após mudanças)
```

## Regras do edital (já configuradas)
- Objetiva: 20 Conhecimentos Gerais (peso 1) + 30 Específicos (peso 2). Habilitação com nota >= 6,00.
- Redação dissertativo-argumentativa de 20 a 30 linhas, 10 pontos, mínimo 6, eliminatória.
- O edital só informa o total por bloco; a divisão por matéria em `concursos.ts` é estimada (`questoesEstimadas: true`).
- Nota FCC = (acertos gerais x 1 + acertos específicos x 2) / 80 x 10. Sem desconto por erro.

## Convenções obrigatórias
- Textos da interface e do conteúdo em **português do Brasil**.
- **Nunca usar o travessão (—)** em textos, comentários ou interface.
- Questões são **originais**, no estilo da banca. Não copiar questões de provas nem conteúdo de cursinhos.
- Toda questão precisa de: `id` único, `disciplinaId`, `topicoId` existente em `concursos.ts`, 5 alternativas (A a E), `gabarito`, `comentario` com o fundamento (artigo de lei). Campo `assunto` é opcional.
- Manter o gabarito equilibrado entre A, B, C, D e E. Em alternativas numéricas, manter ordem crescente.
- Legislação: conferir sempre a redação vigente no Planalto antes de criar questão ou resumo. Pontos já atualizados:
  - Formação de condutores: **Res. CONTRAN 1.020/2025** (revogou a 789/2020; autoescola opcional, exames mantidos).
  - **Lei 15.153/2025**: toxicológico na 1ª habilitação A e B; transferência eletrônica; multas custeiam CNH de baixa renda.
  - **Lei 15.428/2026**: renovação simplificada da CNH (RNPC); prazos do exame médico seguem 10/5/3 anos.
  - Art. 281 do CTB tem § 1º (não "parágrafo único"); a lei usa "sinistro" no lugar de "acidente".
  - Multas: Res. 918/2022. Placas: Res. 969/2022.
- Componentes de página ficam no nível superior do arquivo (nunca declarar componente dentro de outro componente).
- Nova tabela: adicionar em `TableName` (types.ts), criar no `schema.sql` com as 4 políticas RLS "dono_*" e `user_id default auth.uid()`.

## Comandos
```bash
npm install
npm run dev              # http://localhost:5173 (modo local sem .env.local)
npx tsc -b               # checagem de tipos
npm run build            # build para Vercel (dist/)
npm run build:pages      # build para GitHub Pages (docs/)
npm run build:arquivo    # gera dist-arquivo/index.html (arquivo único)
```

## Pendências (ordem sugerida)
1. Resumos das matérias gerais em `aulas.ts`: Português pronto; faltam Matemática e Raciocínio Lógico, Geografia e História do MA, Informática.
2. Mais questões, principalmente Português (reescrita, pontuação, crase) e CTB.
3. Ligar o Supabase (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` num `.env.local` antes do `build:pages`) para sincronizar celular e computador.
4. Exportar/importar backup dos dados do modo local (para migrar ao Supabase).
5. Permitir ajustar pelo app a divisão estimada de questões por matéria.
6. Cadastrar o próximo concurso em `concursos.ts`.
