# Aprova: plataforma de estudos para concursos

React + TypeScript + Vite, com dados no Supabase. Primeiro alvo: **Analista de Trânsito do DETRAN-MA** (Concurso Unificado MA, Edital 02/2026, banca FCC, prova em 11/04/2027).

## O que tem

| Módulo | O que faz |
|---|---|
| **Painel** | Dias para a prova, horas da semana, % do edital, acerto, nota projetada pela banca, revisões do dia, próximas datas do cronograma e evolução nos simulados. |
| **Ciclo** | Distribui suas horas semanais pelas matérias usando peso no edital × seu nível (1 a 5) × seu acerto nas questões. Cronômetro e registro de sessões. "Nova volta" reinicia o ciclo. |
| **Aulas** | Resumo de cada tópico das matérias específicas (38 tópicos: CTB, CONTRAN, Constitucional/Administrativo, Licitações), com "para decorar", pegadinhas da banca, links para a lei seca oficial e espaço para seus links de videoaula, PDFs e anotações. |
| **Edital** | Edital verticalizado com 72 tópicos. Marcar um tópico como estudado agenda revisões em 1, 7 e 30 dias. |
| **Questões** | Treino com filtro por matéria, tópico, não respondidas e caderno de erros. Cadastro manual e importação em JSON. Qualquer questão vira flashcard com um clique. |
| **Revisão** | Revisões de tópicos vencidas e flashcards com repetição espaçada (SM-2). |
| **Simulado** | Monta a prova com a distribuição do edital, cronometra no ritmo real (3,4 min por questão) e corrige pela regra da banca. |
| **Banca** | Avaliação conforme a banca: nota projetada, acerto necessário, tempo por questão, ranking de onde investir tempo, perfil da banca e redação com checagens automáticas e autoavaliação pelos critérios da banca. |

### Como a banca entra na avaliação

As regras ficam em `src/data/bancas.ts`:

- **FCC**: 5 alternativas, erro não desconta. Nota = soma ponderada dos acertos (gerais peso 1, específicas peso 2) sobre o máximo, escala 0 a 10. Corte 6,00 na objetiva (item 9.3 do edital).
- **Cebraspe**: certo/errado, uma errada anula uma certa.
- **FGV**: 5 alternativas, sem desconto.

Ao mudar de concurso, a banca do concurso passa a valer em todo o app (simulado, projeção, redação).

## Abrir sem instalar nada

`npm run build:arquivo` gera `dist-arquivo/index.html`: um arquivo único que abre com dois cliques no navegador, em modo local (dados salvos no próprio navegador). Abrir o `index.html` da raiz do projeto não funciona: ele é o código-fonte e fica em branco.

## Rodar no computador

```bash
npm install
npm run dev
```

Sem `.env.local`, o app roda em **modo local** (dados no navegador). Bom para testar.

## Ligar ao Supabase

> Se você já tinha rodado o `schema.sql` antes, rode de novo: ele é idempotente e cria a tabela `materiais` e a coluna `assunto` da versão 2.

1. Crie um projeto em supabase.com.
2. No **SQL Editor**, rode todo o arquivo `supabase/schema.sql` (cria as 9 tabelas com RLS: cada usuário só vê os próprios dados).
3. Em **Project Settings > API**, copie a URL e a chave `anon`.
4. Copie `.env.example` para `.env.local` e preencha.
5. Em **Authentication > Providers**, deixe Email ativo. Se quiser entrar sem confirmar e-mail, desligue "Confirm email".
6. `npm run dev` e crie sua conta na tela de login.

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Na Vercel: **Add New > Project**, importe o repositório (framework: Vite).
3. Em **Environment Variables**, cadastre `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
4. Deploy. O `vercel.json` já cuida das rotas (React Router).
5. No Supabase, em **Authentication > URL Configuration**, coloque a URL da Vercel em Site URL.

## Banco de questões

`src/data/questoes.ts` e `questoes-extra.ts` trazem 157 questões **originais** no estilo FCC (não são de provas anteriores), cobrindo as 8 matérias, com gabarito equilibrado entre A e E e comentário com o fundamento legal. Cada questão mostra o **assunto** (matéria, tópico e artigo) e um botão para pesquisar o conteúdo no Google. Para ter volume, importe as suas em **Questões > Importar**:

```json
[
  {
    "disciplina": "ctb",
    "topico": "ctb-9",
    "banca": "fcc",
    "enunciado": "...",
    "alternativas": { "A": "...", "B": "...", "C": "...", "D": "...", "E": "..." },
    "gabarito": "C",
    "comentario": "Art. X do CTB",
    "fonte": "FCC 2018 DETRAN-MA"
  }
]
```

Os códigos de matérias e tópicos aparecem na própria tela de importação.

## Adicionar o próximo concurso

Em `src/data/concursos.ts`, copie o objeto do DETRAN-MA e ajuste: banca, data, nota mínima, disciplinas (questões e peso) e tópicos. Ele aparece no seletor **Ciclo > Ajustar plano**. Se a banca for nova, cadastre em `src/data/bancas.ts`.

## Pontos para conferir no edital

- O edital informa só o total por bloco (20 gerais e 30 específicas). A divisão por matéria em `concursos.ts` é estimada; ajuste se sair o edital verticalizado oficial.
- Os critérios de redação da FCC usados na autoavaliação seguem o modelo usual da banca; confira o item 10 do edital.

## Estrutura

```
src/
  app/         Auth (login Supabase), Estudo (contexto do plano/concurso/banca), Layout
  components/  QuestaoCard, componentes de UI
  data/        bancas, concursos (edital), questoes
  lib/         db (Supabase ou localStorage), ciclo, scoring (regras da banca), srs, util
  pages/       Painel, Ciclo, Edital, Questoes, Revisao, Simulado, Banca
supabase/schema.sql
```
