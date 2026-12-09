import type { Banca } from '../lib/types'

// Perfis das bancas. As características descrevem o estilo de cobrança mais comum;
// confirme sempre as regras de pontuação no edital do concurso que você vai fazer.

export const BANCAS: Banca[] = [
  {
    id: 'fcc',
    nome: 'Fundação Carlos Chagas',
    sigla: 'FCC',
    formato: 'multipla',
    alternativas: 5,
    penalidadeErro: 0,
    caracteristicas: [
      'Múltipla escolha com 5 alternativas (A a E); erro não desconta ponto, então nunca deixe em branco.',
      'Cobra muito a literalidade da lei: troca de prazos, números, "pode" por "deve" e listas incompletas.',
      'Português com foco em gramática normativa: crase, concordância, regência, pontuação e reescrita sem alterar o sentido.',
      'Raciocínio lógico com sequências, proporções, porcentagem e problemas de enunciado longo.',
      'Questões de legislação específica costumam ser diretas, mas exigem decorar prazos e valores.',
    ],
    dicas: [
      'Leia a lei seca das matérias específicas (CTB e Lei 14.133) e grife prazos, números e exceções.',
      'Treine reescrita de frases: a FCC pergunta se a nova redação "mantém o sentido e a correção".',
      'Marque o tempo: 50 questões + redação em 4 horas dá cerca de 3 minutos por questão e 1h10 para a redação.',
      'Nas específicas (peso 2), cada acerto vale o dobro: priorize CTB e Resoluções do CONTRAN.',
    ],
    criteriosRedacao: [
      { id: 'conteudo', nome: 'Conteúdo e argumentação', pontos: 4, descricao: 'Adequação ao tema, perspectiva crítica, consistência e progressão dos argumentos.' },
      { id: 'estrutura', nome: 'Estrutura e coesão', pontos: 3, descricao: 'Gênero dissertativo-argumentativo, introdução/desenvolvimento/conclusão, paragrafação e uso de conectivos.' },
      { id: 'expressao', nome: 'Expressão (norma culta)', pontos: 3, descricao: 'Ortografia, acentuação, concordância, regência, pontuação, clareza e precisão vocabular.' },
    ],
  },
  {
    id: 'cebraspe',
    nome: 'Cebraspe',
    sigla: 'Cebraspe',
    formato: 'certo_errado',
    alternativas: 2,
    penalidadeErro: 1,
    caracteristicas: [
      'Itens de Certo ou Errado: cada item errado anula um certo (na maioria dos editais).',
      'Deixar em branco não pontua nem desconta: chutar pode custar caro.',
      'Cobra interpretação e jurisprudência, além da lei; itens com "sempre", "nunca" e "apenas" merecem atenção.',
    ],
    dicas: [
      'Só marque quando tiver segurança razoável; calcule a sua taxa de acerto em itens que você "acha".',
      'Treine em blocos de 120 itens para acostumar com o ritmo.',
    ],
    criteriosRedacao: [
      { id: 'apresentacao', nome: 'Apresentação e estrutura', pontos: 2, descricao: 'Estrutura textual e organização das ideias.' },
      { id: 'conteudo', nome: 'Desenvolvimento do tema', pontos: 6, descricao: 'Abordagem dos aspectos pedidos no comando.' },
      { id: 'expressao', nome: 'Domínio da língua', pontos: 2, descricao: 'Erros desconta pontos proporcionalmente ao número de linhas.' },
    ],
  },
  {
    id: 'fgv',
    nome: 'Fundação Getulio Vargas',
    sigla: 'FGV',
    formato: 'multipla',
    alternativas: 5,
    penalidadeErro: 0,
    caracteristicas: [
      'Múltipla escolha com 5 alternativas e enunciados longos, muitas vezes com casos práticos.',
      'Português interpretativo e com muitos textos; lógica com problemas contextualizados.',
    ],
    dicas: ['Treine leitura rápida e eliminação de alternativas.', 'Faça questões de casos práticos de Direito Administrativo.'],
    criteriosRedacao: [
      { id: 'conteudo', nome: 'Conteúdo', pontos: 5, descricao: 'Adequação ao tema e argumentação.' },
      { id: 'estrutura', nome: 'Estrutura', pontos: 2, descricao: 'Organização textual e coesão.' },
      { id: 'expressao', nome: 'Expressão', pontos: 3, descricao: 'Norma culta.' },
    ],
  },
]

export const bancaPorId = (id: string) => BANCAS.find((b) => b.id === id) ?? BANCAS[0]
