import type { Concurso } from '../lib/types'

// Para adicionar outro concurso, copie o objeto abaixo e ajuste pelo edital.

const t = (prefixo: string, nomes: string[]) => nomes.map((nome, i) => ({ id: `${prefixo}-${i + 1}`, nome }))

export const CONCURSOS: Concurso[] = [
  {
    id: 'detran-ma-2027-analista',
    orgao: 'DETRAN-MA (Concurso Unificado MA, Edital 02/2026)',
    cargo: 'Analista de Trânsito',
    nivel: 'Superior (qualquer área)',
    bancaId: 'fcc',
    dataProva: '2027-04-11',
    duracaoMin: 240,
    notaMinima: 6,
    redacao: { tipo: 'Dissertativo-argumentativo', linhasMin: 20, linhasMax: 30, pontos: 10, notaMinima: 6 },
    fonte: 'Edital nº 01/2026 de abertura (2º edital do Concurso Unificado MA), FCC. Confira sempre o edital oficial em concursosfcc.com.br.',
    observacoes: [
      'Objetiva: 20 questões de Conhecimentos Gerais (peso 1) e 30 de Conhecimentos Específicos (peso 2).',
      'Habilitação na objetiva com nota igual ou superior a 6,00 (item 9.3 do edital).',
      'Redação de 20 a 30 linhas, vale 10 pontos, eliminatória; a FCC corrige até a 240ª posição da ampla concorrência.',
      'Prova de títulos classificatória (até 2 pontos) para nível superior.',
      'O edital informa só o total de questões por bloco; a divisão por disciplina abaixo é uma estimativa ajustável.',
    ],
    cronograma: [
      { data: '2027-01-05', evento: 'Início das inscrições (10h) e pedidos de isenção até 07/01' },
      { data: '2027-01-22', evento: 'Resultado dos pedidos de isenção' },
      { data: '2027-02-04', evento: 'Fim das inscrições (23h59)' },
      { data: '2027-02-05', evento: 'Último dia para pagar a taxa (R$ 120)' },
      { data: '2027-03-23', evento: 'Convocação para as provas (local e horário)' },
      { data: '2027-04-11', evento: 'Provas objetiva e redação (turno da tarde)' },
      { data: '2027-04-12', evento: 'Gabaritos preliminares' },
      { data: '2027-04-14', evento: 'Fim do prazo de recursos contra o gabarito' },
      { data: '2027-06-14', evento: 'Resultado preliminar das provas' },
      { data: '2027-07-20', evento: 'Resultado definitivo das provas' },
      { data: '2027-07-23', evento: 'Envio de títulos (até 26/07)' },
    ],
    disciplinas: [
      {
        id: 'portugues',
        nome: 'Língua Portuguesa',
        grupo: 'gerais',
        questoes: 6,
        questoesEstimadas: true,
        peso: 1,
        topicos: t('port', [
          'Interpretação e compreensão de textos',
          'Ortografia e acentuação gráfica',
          'Emprego do sinal indicativo de crase',
          'Morfossintaxe e classes de palavras',
          'Pontuação',
          'Concordância verbal e nominal',
          'Regência verbal e nominal',
          'Coordenação e subordinação',
          'Reescrita de frases e períodos',
          'Figuras de linguagem',
          'Redação oficial',
        ]),
      },
      {
        id: 'matematica',
        nome: 'Matemática e Raciocínio Lógico',
        grupo: 'gerais',
        questoes: 5,
        questoesEstimadas: true,
        peso: 1,
        topicos: t('mat', [
          'Estruturas lógicas e proposições',
          'Raciocínio verbal e sequencial',
          'Números inteiros e racionais; frações',
          'Razões e proporções; regra de três',
          'Porcentagem',
          'Noções de estatística (média, moda, mediana)',
        ]),
      },
      {
        id: 'geohist-ma',
        nome: 'Geografia e História do Maranhão',
        grupo: 'gerais',
        questoes: 4,
        questoesEstimadas: true,
        peso: 1,
        topicos: t('ma', [
          'Formação territorial e regiões do Maranhão',
          'Aspectos físicos: relevo, clima e vegetação',
          'Hidrografia e litoral',
          'População e economia',
          'Questões ambientais',
          'Povos tradicionais (indígenas e quilombolas)',
          'Formação histórica: da colonização à Independência',
          'Maranhão no Império e na República até a redemocratização',
          'Cultura e patrimônio',
        ]),
      },
      {
        id: 'informatica',
        nome: 'Noções de Informática',
        grupo: 'gerais',
        questoes: 5,
        questoesEstimadas: true,
        peso: 1,
        topicos: t('inf', [
          'Hardware e software',
          'Sistema operacional Windows',
          'Ferramentas de escritório e armazenamento em nuvem',
          'Correio eletrônico e reuniões virtuais',
          'Navegadores e internet',
          'Segurança da informação',
          'Inteligência artificial generativa',
          'LGPD e governo digital',
        ]),
      },
      {
        id: 'ctb',
        nome: 'Legislação de Trânsito (CTB)',
        grupo: 'especificos',
        questoes: 10,
        questoesEstimadas: true,
        peso: 2,
        topicos: t('ctb', [
          'Disposições preliminares e Sistema Nacional de Trânsito',
          'Normas gerais de circulação e conduta',
          'Pedestres e condutores de veículos não motorizados',
          'Sinalização de trânsito',
          'Engenharia de tráfego, operação e fiscalização',
          'Veículos: classificação, segurança e identificação',
          'Registro e licenciamento de veículos',
          'Habilitação',
          'Infrações',
          'Penalidades',
          'Medidas administrativas',
          'Processo administrativo',
          'Crimes de trânsito',
        ]),
      },
      {
        id: 'contran',
        nome: 'Normas e Resoluções do CONTRAN',
        grupo: 'especificos',
        questoes: 8,
        questoesEstimadas: true,
        peso: 2,
        topicos: t('cont', [
          'Formação de condutores, exames e CNH',
          'Cursos de reciclagem e especializados',
          'Credenciamento de entidades',
          'Autuação, notificação, defesa prévia e recursos',
          'Suspensão do direito de dirigir e cassação da CNH',
          'RENAINF e RENAEST',
          'Remoção, retenção e leilão de veículos',
          'Placas de identificação veicular (PIV)',
          'Vistoria e transferência de propriedade',
        ]),
      },
      {
        id: 'direito',
        nome: 'Direito Constitucional e Administrativo',
        grupo: 'especificos',
        questoes: 7,
        questoesEstimadas: true,
        peso: 2,
        topicos: t('dir', [
          'Constituição: princípios fundamentais',
          'Direitos e garantias fundamentais',
          'Organização do Estado',
          'Princípios da Administração Pública',
          'Atos administrativos',
          'Agentes públicos',
          'Poderes administrativos',
          'Responsabilidade civil do Estado',
          'Processo administrativo',
        ]),
      },
      {
        id: 'licitacoes',
        nome: 'Licitações e Contratos (Lei 14.133/2021)',
        grupo: 'especificos',
        questoes: 5,
        questoesEstimadas: true,
        peso: 2,
        topicos: t('lic', [
          'Princípios e agentes',
          'Fase preparatória e planejamento',
          'Modalidades de licitação',
          'Critérios de julgamento',
          'Contratação direta: dispensa e inexigibilidade',
          'Contratos administrativos',
          'Sanções administrativas',
        ]),
      },
    ],
  },
]

export const concursoPorId = (id: string | undefined) => CONCURSOS.find((c) => c.id === id) ?? CONCURSOS[0]

export function disciplinaPorId(id: string) {
  for (const c of CONCURSOS) {
    const d = c.disciplinas.find((x) => x.id === id)
    if (d) return d
  }
  return undefined
}

export function topicoPorId(id: string | null | undefined) {
  if (!id) return undefined
  for (const c of CONCURSOS) for (const d of c.disciplinas) {
    const tp = d.topicos.find((x) => x.id === id)
    if (tp) return tp
  }
  return undefined
}
