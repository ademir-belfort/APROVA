import type { Aula, LeiRef } from '../lib/types'

// Resumos originais, baseados no texto vigente das normas (conferido em dez/2026).
// Sempre confira a lei seca: a FCC cobra a literalidade.

const CTB = (artigos: string): LeiRef => ({ nome: 'CTB, Lei 9.503/1997 (compilada)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm', artigos })
const CF = (artigos: string): LeiRef => ({ nome: 'Constituição Federal (compilada)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm', artigos })
const L14133 = (artigos: string): LeiRef => ({ nome: 'Lei 14.133/2021 (Licitações)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm', artigos })
const L9784 = (artigos: string): LeiRef => ({ nome: 'Lei 9.784/1999 (processo administrativo federal, referência)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm', artigos })
const RES1020: LeiRef = { nome: 'Resolução CONTRAN 1.020/2025 (formação e habilitação)', url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf' }
const RES918: LeiRef = { nome: 'Resolução CONTRAN 918/2022 (multas, autuação e notificação; compilada)', url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-Senatran/resolucoes2/Resoluo918.compilada.pdf' }
const RES969: LeiRef = { nome: 'Resolução CONTRAN 969/2022 (placas PIV)', url: 'https://www.gov.br/transportes/pt-br/pt-br/assuntos/transito/conteudo-contran/resolucoes/resolucao9692022.pdf' }
const L15153: LeiRef = { nome: 'Lei 15.153/2025 (altera o CTB)', url: 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15153.htm' }
const MANUAL: LeiRef = { nome: 'Manual de Redação da Presidência da República, 3ª ed. (2018)', url: 'https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica' }
const D9758: LeiRef = { nome: 'Decreto 9.758/2019 (formas de tratamento no Executivo federal)', url: 'https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Decreto/D9758.htm' }
const ACORDO: LeiRef = { nome: 'Acordo Ortográfico da Língua Portuguesa (Decreto 6.583/2008)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm' }
const VOLP: LeiRef = { nome: 'VOLP, Vocabulário Ortográfico da Língua Portuguesa (ABL)', url: 'https://www.academia.org.br/nossa-lingua/busca-no-vocabulario' }

export const AULAS: Aula[] = [
  // =================== CTB ===================
  {
    topicoId: 'ctb-1',
    resumo: [
      'O CTB rege o trânsito de qualquer natureza nas vias terrestres abertas à circulação. Trânsito é a utilização das vias por pessoas, veículos e animais, isolados ou em grupos, conduzidos ou não, para circulação, parada, estacionamento e operação de carga ou descarga (art. 1º, § 1º).',
      'O trânsito em condições seguras é direito de todos e dever dos órgãos do Sistema Nacional de Trânsito (SNT). Esses órgãos respondem objetivamente por danos causados ao cidadão por ação, omissão ou erro na execução de programas e serviços que garantam o trânsito seguro (art. 1º, §§ 2º e 3º).',
      'O SNT (art. 7º) é formado por: CONTRAN; CETRAN e CONTRANDIFE; órgãos executivos de trânsito da União, Estados, DF e Municípios; órgãos executivos rodoviários; Polícia Rodoviária Federal; Polícias Militares; e JARI.',
      'O CONTRAN é o coordenador do sistema e o órgão máximo normativo e consultivo. O CETRAN (no MA) é o órgão normativo, consultivo e coordenador no estado e julga recursos em 2ª instância. O DETRAN é o órgão executivo de trânsito do estado: registra e licencia veículos, habilita condutores, expede a CNH, vistoria e fiscaliza (art. 22).',
      'Os municípios integram o SNT pelo seu órgão executivo de trânsito, que fiscaliza circulação, parada e estacionamento nas vias urbanas e aplica as penalidades correspondentes (art. 24).',
    ],
    decorar: [
      'CONTRAN: coordenador do SNT e órgão máximo normativo e consultivo (art. 7º, I).',
      'CETRAN/CONTRANDIFE: normativos, consultivos e coordenadores no estado/DF; 2ª instância de recursos.',
      'JARI: julga recursos em 1ª instância contra penalidades; funciona junto a cada órgão autuador.',
      'Responsabilidade dos órgãos do SNT: objetiva (art. 1º, § 3º).',
    ],
    pegadinhas: [
      'Trocar "coordenador" do SNT: é o CONTRAN, não o DENATRAN/SENATRAN.',
      'Dizer que a JARI integra só a esfera federal: existe junto a cada órgão que aplica penalidade.',
      'Afirmar que a responsabilidade dos órgãos depende de culpa: é objetiva.',
    ],
    leis: [CTB('arts. 1º a 25'), CF('art. 22, XI (competência privativa da União para legislar sobre trânsito) e art. 144, § 10 (segurança viária)')],
  },
  {
    topicoId: 'ctb-2',
    resumo: [
      'A circulação se faz pelo lado direito da via (art. 29, I). O condutor deve guardar distância de segurança lateral e frontal, considerando velocidade, condições do local e do clima (art. 29, II).',
      'Preferência em locais não sinalizados (art. 29, III): no fluxo de rodovia, quem já circula por ela; em rotatória, quem circula por ela; nos demais casos, quem vem pela direita.',
      'Veículos de socorro, bombeiros, polícia, fiscalização e operação de trânsito e ambulâncias têm prioridade de trânsito e livre circulação quando em serviço de urgência e identificados por dispositivos de alarme sonoro e iluminação vermelha intermitente (art. 29, VII).',
      'Velocidade máxima onde não há sinalização (art. 61): em vias urbanas, 80 km/h (trânsito rápido), 60 (arterial), 40 (coletora) e 30 (local). Em rodovias de pista dupla, 110 km/h para automóveis, camionetas e motocicletas e 90 para os demais; em pista simples, 100 e 90; em estradas, 60 km/h.',
      'Crianças com menos de 10 anos que não tenham atingido 1,45 m devem ser transportadas no banco traseiro, em dispositivo de retenção adequado (art. 64).',
    ],
    decorar: [
      'Vias urbanas: 80 / 60 / 40 / 30 km/h (trânsito rápido / arterial / coletora / local).',
      'Rodovias: pista dupla 110 (leves) e 90 (demais); pista simples 100 e 90. Estradas: 60.',
      'Preferência sem sinalização: rodovia > rotatória > quem vem pela direita.',
      'Criança: menor de 10 anos e abaixo de 1,45 m no banco traseiro, com dispositivo de retenção.',
    ],
    pegadinhas: [
      'Inverter a velocidade de via arterial (60) com coletora (40).',
      'Dizer que em rotatória tem preferência quem vai entrar nela.',
      'Afirmar que a prioridade dos veículos de emergência existe mesmo sem alarme e luz ligados.',
    ],
    leis: [CTB('arts. 26 a 67')],
  },
  {
    topicoId: 'ctb-3',
    resumo: [
      'O pedestre tem prioridade de passagem nas faixas a ele destinadas, exceto onde houver semáforo, caso em que deve obedecer ao sinal (art. 70). O pedestre deve usar calçadas e passeios; onde não houver, circula pelos acostamentos ou, em último caso, pela pista, em fila única e em sentido contrário ao dos veículos, salvo perigo (art. 68).',
      'Bicicletas têm preferência sobre veículos automotores. Onde não houver ciclovia, ciclofaixa ou acostamento, circulam nos bordos da pista, no mesmo sentido do tráfego (art. 58).',
      'O ciclista desmontado empurrando a bicicleta equipara-se ao pedestre em direitos e deveres (art. 68, § 1º).',
    ],
    decorar: [
      'Bicicleta sem ciclovia: bordo da pista, no MESMO sentido dos veículos.',
      'Pedestre sem calçada nem acostamento (fora da área urbana): fila única, sentido CONTRÁRIO ao dos veículos.',
      'Ciclista empurrando bicicleta = pedestre.',
    ],
    pegadinhas: ['Trocar o sentido de circulação do ciclista (mesmo sentido) com o do pedestre na pista (sentido contrário).'],
    leis: [CTB('arts. 58, 68 a 71 e 254 a 255')],
  },
  {
    topicoId: 'ctb-4',
    resumo: [
      'Sinalização é o conjunto de sinais e dispositivos para orientar os usuários. Classifica-se em: vertical, horizontal, dispositivos de sinalização auxiliar, luminosa, sonora e gestos do agente e do condutor (art. 87).',
      'Ordem de prevalência (art. 89): 1º as ordens do agente de trânsito sobre as normas de circulação e outros sinais; 2º as indicações do semáforo sobre os demais sinais; 3º as indicações dos sinais sobre as demais normas de trânsito.',
      'Não serão aplicadas as sanções previstas no CTB por inobservância à sinalização quando esta for insuficiente ou incorreta (art. 90). Nenhuma via pavimentada pode ser entregue após construção ou reaberta sem a devida sinalização (art. 88).',
      'Os sinais verticais se dividem em regulamentação (obrigações, limitações, proibições; ex.: "Pare", em octógono vermelho), advertência (perigo; em regra amarelos) e indicação (orientação).',
    ],
    decorar: ['Prevalência: AGENTE > SEMÁFORO > SINAIS > NORMAS GERAIS.', 'Sinalização insuficiente ou incorreta: não se aplica sanção (art. 90).'],
    pegadinhas: ['Colocar o semáforo acima da ordem do agente.', 'Afirmar que a falta de sinalização não afasta a multa.'],
    leis: [CTB('arts. 80 a 90 e Anexo II')],
  },
  {
    topicoId: 'ctb-5',
    resumo: [
      'Engenharia de tráfego, operação, fiscalização e policiamento ostensivo de trânsito são atribuições dos órgãos do SNT dentro de suas circunscrições.',
      'A Constituição (art. 144, § 10, incluído pela EC 82/2014) trata da segurança viária: exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio, compreende educação, engenharia e fiscalização de trânsito e, nos Estados, DF e Municípios, compete aos órgãos executivos de trânsito e a seus agentes, estruturados em carreira.',
      'Polos geradores de tráfego (shoppings, escolas grandes, hospitais) dependem de anuência prévia do órgão de trânsito para aprovação do projeto (art. 93).',
    ],
    decorar: ['Segurança viária na CF: educação + engenharia + fiscalização (art. 144, § 10).', 'Polo gerador de tráfego: anuência prévia do órgão com circunscrição sobre a via (art. 93).'],
    pegadinhas: ['Dizer que a segurança viária está fora do capítulo de segurança pública da CF.'],
    leis: [CTB('arts. 91 a 95'), CF('art. 144, § 10')],
  },
  {
    topicoId: 'ctb-6',
    resumo: [
      'Os veículos se classificam quanto à tração (automotor, elétrico, de propulsão humana, de tração animal, reboque ou semirreboque), à espécie (passageiros, carga, misto, competição, tração, especial, coleção) e à categoria (oficial, de representação diplomática, particular, de aluguel, de aprendizagem) (art. 96).',
      'Nenhum veículo pode transitar sem os equipamentos obrigatórios definidos pelo CONTRAN (art. 105). Alterações de características dependem de autorização prévia do órgão de trânsito (art. 98).',
      'A identificação externa é feita por placas dianteira e traseira, lacradas na estrutura do veículo, no padrão definido pelo CONTRAN (art. 115). A identificação interna é feita pelo chassi (VIN) gravado (art. 114).',
    ],
    decorar: ['Categorias: oficial, diplomática, particular, aluguel, aprendizagem.', 'Placas: dianteira e traseira, padrão CONTRAN (hoje Res. 969/2022, modelo Mercosul).'],
    pegadinhas: ['Confundir espécie (carga, passageiros...) com categoria (particular, aluguel...).'],
    leis: [CTB('arts. 96 a 117'), RES969],
  },
  {
    topicoId: 'ctb-7',
    resumo: [
      'Todo veículo automotor, elétrico, articulado, reboque ou semirreboque deve ser registrado no órgão executivo de trânsito do estado/DF, no município de domicílio ou residência do proprietário (art. 120). Registrado, recebe o Certificado de Registro de Veículo (CRV).',
      'Novo CRV é obrigatório na transferência de propriedade, mudança de domicílio ou residência para outro município, alteração de característica e mudança de categoria (art. 123). Na transferência, o prazo é de 30 dias (art. 123, § 1º).',
      'Se o comprador não fizer a transferência no prazo, o antigo proprietário deve, em 60 dias, encaminhar ao órgão de trânsito cópia do comprovante de transferência assinado e datado; se não o fizer, responde solidariamente pelas penalidades até a data da comunicação (art. 134). A Lei 15.153/2025 permite a transferência integralmente eletrônica, com assinatura em plataforma homologada.',
      'O licenciamento é anual: o veículo só circula com o Certificado de Licenciamento Anual (CLA/CRLV) válido, que exige quitação de tributos, encargos e multas vinculadas ao veículo (arts. 130 e 131). Conduzir veículo não registrado ou não licenciado é infração gravíssima, com remoção (art. 230, V).',
    ],
    decorar: ['Transferência: 30 dias para o comprador (art. 123, § 1º).', 'Comunicação de venda pelo vendedor: 60 dias (art. 134).', 'Licenciamento: anual (art. 130).', 'Veículo não licenciado: gravíssima + remoção (art. 230, V).'],
    pegadinhas: ['Trocar 30 (comprador) por 60 (vendedor).', 'Dizer que o vendedor que não comunica a venda não responde por nada.'],
    leis: [CTB('arts. 120 a 135 e 230'), L15153],
  },
  {
    topicoId: 'ctb-8',
    resumo: [
      'Requisitos para habilitação (art. 140): ser penalmente imputável (18 anos), saber ler e escrever e possuir documento de identidade e CPF.',
      'Exames (art. 147): aptidão física e mental, avaliação psicológica, legislação de trânsito, noções de primeiros socorros e direção veicular. O exame de aptidão física e mental é renovado a cada 10 anos (menos de 50 anos), 5 anos (50 a 69) e 3 anos (70 ou mais), e o perito pode reduzir esses prazos (art. 147, §§ 2º e 4º).',
      'O aprovado recebe a Permissão para Dirigir, válida por 1 ano. A CNH definitiva é concedida se, nesse ano, o condutor não cometer infração grave ou gravíssima nem for reincidente em infração média (art. 148, §§ 2º e 3º).',
      'Categorias (art. 143): A (2 ou 3 rodas); B (até 3.500 kg e até 8 lugares além do motorista); C (carga acima de 3.500 kg); D (passageiros acima de 8 lugares além do motorista); E (combinação com unidade acoplada de 6.000 kg ou mais, ou lotação acima de 8 lugares).',
      'Exame toxicológico (art. 148-A): obrigatório para obter e renovar as categorias C, D e E, com janela de detecção mínima de 90 dias. A Lei 15.153/2025 estendeu a exigência à primeira habilitação nas categorias A e B.',
      'Desde a Resolução CONTRAN 1.020/2025, a autoescola deixou de ser obrigatória: o candidato pode se preparar por app, EAD ou instrutor autônomo credenciado, mas os exames continuam obrigatórios.',
    ],
    decorar: [
      'Exame médico: 10 anos (< 50) / 5 anos (50 a 69) / 3 anos (70+).',
      'Permissão para Dirigir: 1 ano.',
      'Categorias: B até 3.500 kg e 8 lugares; D acima de 8 lugares; E acoplado de 6.000 kg ou mais.',
      'Toxicológico: C, D, E (obter e renovar) e 1ª habilitação A e B (Lei 15.153/2025); janela de 90 dias.',
    ],
    pegadinhas: [
      'Contar o motorista nos 8 lugares: o limite é "excluído o do motorista".',
      'Dizer que infração média isolada impede a CNH definitiva: só a reincidência em média impede.',
      'Usar prazos antigos do exame médico (5 anos para todos; 3 anos a partir de 65).',
    ],
    leis: [CTB('arts. 140 a 160'), RES1020, L15153],
  },
  {
    topicoId: 'ctb-9',
    resumo: [
      'Infração é a inobservância de preceito do CTB, da legislação complementar ou das resoluções do CONTRAN (art. 161). Classifica-se em leve, média, grave e gravíssima, com pontos e valores fixos (arts. 258 e 259). Algumas gravíssimas têm multa multiplicada (2, 3, 5, 10 ou 20 vezes).',
      'Infrações clássicas: dirigir sem habilitação (art. 162, I: gravíssima, multa x3, retenção do veículo até apresentação de condutor habilitado); com CNH suspensa ou cassada (162, II: gravíssima, x3); em categoria diferente (162, III: gravíssima, x2).',
      'Álcool (art. 165) e recusa ao teste (art. 165-A): gravíssimas, multa x10 e suspensão por 12 meses; recolhimento do documento e retenção do veículo. Reincidência em 12 meses: multa em dobro.',
      'Excesso de velocidade (art. 218): até 20% acima, média; de 20% a 50%, grave; acima de 50%, gravíssima x3 com suspensão. Segurar ou manusear celular ao dirigir: gravíssima (art. 252, parágrafo único).',
      'Omissão de socorro do condutor envolvido em sinistro com vítima (art. 176): gravíssima, x5 e suspensão. Manobras perigosas (arrancada brusca, derrapagem, "zerinho"; art. 175): gravíssima, x10 e suspensão.',
    ],
    decorar: [
      'Pontos: gravíssima 7, grave 5, média 4, leve 3 (art. 259).',
      'Valores: gravíssima R$ 293,47; grave R$ 195,23; média R$ 130,16; leve R$ 88,38 (art. 258).',
      'Sem CNH: x3; categoria errada: x2; álcool/recusa: x10 + suspensão 12 meses; omissão de socorro: x5.',
      'Velocidade: até 20% média; 20 a 50% grave; acima de 50% gravíssima x3 + suspensão.',
    ],
    pegadinhas: ['Trocar o multiplicador de dirigir sem CNH (3) pelo de categoria diferente (2).', 'Dizer que a recusa ao bafômetro não gera infração se o condutor não aparenta embriaguez.', 'Celular na mão é gravíssima, não média.'],
    leis: [CTB('arts. 161 a 255 e 258 a 259')],
  },
  {
    topicoId: 'ctb-10',
    resumo: [
      'Penalidades (art. 256): advertência por escrito, multa, suspensão do direito de dirigir, cassação da CNH, cassação da Permissão para Dirigir e frequência obrigatória em curso de reciclagem. A apreensão do veículo deixou de ser penalidade (inciso IV revogado).',
      'Penalidades são aplicadas pela autoridade de trânsito; medidas administrativas são adotadas pela autoridade ou por seus agentes, para fazer cessar a irregularidade (art. 269).',
      'Advertência por escrito (art. 267): para infração leve ou média, se o infrator não cometeu nenhuma outra infração nos últimos 12 meses.',
      'Suspensão por pontos (art. 261, I): 20 pontos com duas ou mais gravíssimas; 30 com uma gravíssima; 40 sem gravíssima, em 12 meses. Para quem exerce atividade remunerada, 40 pontos independentemente da natureza, com opção de curso preventivo ao atingir 30 (§ 5º). Prazo da suspensão por pontos: 6 meses a 1 ano (reincidência: 8 meses a 2 anos); nas infrações que já preveem suspensão: 2 a 8 meses (reincidência: 8 a 18 meses).',
      'Cassação da CNH (art. 263): dirigir com o direito suspenso; reincidência em 12 meses de certas infrações (como 162, III, 163, 164, 165, 173, 174 e 175); condenação judicial por crime de trânsito. Reabilitação após 2 anos, com todos os exames.',
    ],
    decorar: [
      'Suspensão: 20 / 30 / 40 pontos conforme 2+, 1 ou 0 gravíssimas. Profissional: 40.',
      'Suspensão por pontos: 6 meses a 1 ano. Por infração específica: 2 a 8 meses.',
      'Cassação: reabilitação depois de 2 anos, refazendo os exames.',
      'Advertência: leve ou média, sem outra infração em 12 meses.',
    ],
    pegadinhas: ['Listar "apreensão do veículo" como penalidade vigente.', 'Inverter a escala 20/30/40.', 'Dizer que advertência cabe em infração grave.'],
    leis: [CTB('arts. 256 a 268')],
  },
  {
    topicoId: 'ctb-11',
    resumo: [
      'Medidas administrativas (art. 269) não são punição: servem para regularizar a situação. São elas: retenção do veículo, remoção do veículo, recolhimento da CNH, recolhimento da Permissão para Dirigir, recolhimento do CRV, recolhimento do CLA, transbordo do excesso de carga, teste de alcoolemia ou perícia de substância entorpecente, recolhimento de animais soltos e realização de exames.',
      'Retenção: o veículo fica no local até a irregularidade ser sanada (ex.: falta de cinto, art. 167). Se não puder ser sanada no local, o veículo pode ser liberado a condutor habilitado ou recolhido conforme o caso.',
      'Remoção: o veículo é levado ao depósito (ex.: estacionamento em local proibido com remoção prevista; veículo não licenciado). A restituição depende do pagamento de despesas e da regularização.',
    ],
    decorar: ['Cinto (art. 167): grave + retenção até colocar o cinto.', 'Medida administrativa é aplicada pelo agente; penalidade, pela autoridade.'],
    pegadinhas: ['Classificar retenção ou remoção como penalidade.'],
    leis: [CTB('arts. 269 a 279')],
  },
  {
    topicoId: 'ctb-12',
    resumo: [
      'Constatada a infração, lavra-se o auto de infração (art. 280), com tipificação, local, data e hora, placa e espécie do veículo, identificação do órgão e do agente ou equipamento.',
      'A notificação da autuação deve ser expedida em até 30 dias; caso contrário, o auto é arquivado e o registro julgado insubsistente (art. 281, § 1º, II). A notificação traz prazo para defesa da autuação (defesa prévia) não inferior a 30 dias (art. 281-A).',
      'Sem defesa ou com defesa indeferida, aplica-se a penalidade e expede-se a notificação da penalidade (art. 282), com prazo de recurso não inferior a 30 dias. O prazo para notificar a penalidade é de 180 dias, ou 360 se houver defesa prévia, sob pena de decadência (§§ 6º e 7º).',
      'Pagamento com desconto (art. 284): 20% até o vencimento; 40% para quem adere ao sistema de notificação eletrônica e não apresenta defesa nem recurso.',
      'Recursos: 1ª instância na JARI, com efeito suspensivo, julgamento em até 24 meses (art. 285); 2ª instância no CETRAN (penalidades estaduais e municipais), em 30 dias da notificação da decisão da JARI (arts. 288 e 289). Pagar a multa não impede recorrer; se o recurso for provido, o valor é devolvido corrigido (art. 286).',
    ],
    decorar: [
      'Notificação da autuação: até 30 dias, senão arquiva.',
      'Defesa prévia e recurso: prazo não inferior a 30 dias.',
      'Notificar penalidade: 180 dias (360 com defesa prévia).',
      'Descontos: 20% (até o vencimento) e 40% (SNE, sem defesa/recurso).',
      'JARI julga em 24 meses; recurso ao CETRAN em 30 dias.',
    ],
    pegadinhas: ['Dizer que é preciso pagar a multa para recorrer.', 'Dizer que a 2ª instância estadual é o CONTRAN.', 'Inverter 20% e 40%.'],
    leis: [CTB('arts. 280 a 290'), RES918],
  },
  {
    topicoId: 'ctb-13',
    resumo: [
      'Aos crimes de trânsito aplicam-se o Código Penal, o Código de Processo Penal e, no que couber, a Lei 9.099/1995 (art. 291). Na lesão culposa, não se aplicam os benefícios da Lei 9.099 se o condutor estiver sob efeito de álcool, em racha ou a mais de 50 km/h acima do limite (art. 291, § 1º).',
      'Homicídio culposo (art. 302): detenção de 2 a 4 anos; sob efeito de álcool ou substância psicoativa, reclusão de 5 a 8 anos. Lesão culposa (art. 303): detenção de 6 meses a 2 anos; com álcool e lesão grave ou gravíssima, reclusão de 2 a 5 anos.',
      'Embriaguez ao volante (art. 306): detenção de 6 meses a 3 anos, multa e suspensão ou proibição; constatada por 6 dg de álcool por litro de sangue, 0,3 mg por litro de ar alveolar ou sinais de alteração psicomotora.',
      'Racha (art. 308): detenção de 6 meses a 3 anos; se resultar lesão grave, reclusão de 3 a 6 anos; se resultar morte, reclusão de 5 a 10 anos. Omissão de socorro (304), fuga do local (305), violar suspensão (307), dirigir sem habilitação gerando perigo (309), entregar a direção a inabilitado (310) e velocidade incompatível em locais sensíveis (311): detenção de 6 meses a 1 ano (ou multa, em vários deles).',
    ],
    decorar: ['302: 2 a 4 anos (álcool: 5 a 8, reclusão).', '303: 6 meses a 2 anos (álcool + lesão grave: 2 a 5).', '306: 6 meses a 3 anos; 6 dg/L sangue ou 0,3 mg/L ar.', '308: 6 meses a 3 anos; lesão grave 3 a 6; morte 5 a 10.'],
    pegadinhas: ['Confundir a infração administrativa do art. 165 (qualquer concentração) com o crime do art. 306 (limites).', 'Dizer que dirigir sem habilitação é sempre crime: só se gerar perigo de dano (art. 309).'],
    leis: [CTB('arts. 291 a 312-A')],
  },

  // =================== CONTRAN ===================
  {
    topicoId: 'cont-1',
    resumo: [
      'A Resolução CONTRAN 1.020/2025 revogou a antiga Resolução 789/2020 e reorganizou a formação de condutores (programa "CNH do Brasil"). A autoescola (CFC) deixou de ser o único caminho: o candidato pode estudar a parte teórica por aplicativo oficial ou EAD e fazer aulas práticas com CFC ou instrutor autônomo credenciado.',
      'Continuam obrigatórios os exames do art. 147 do CTB: aptidão física e mental, avaliação psicológica, exame teórico de legislação e exame prático de direção. A biometria continua exigida.',
      'Documentos de habilitação: Permissão para Dirigir, Autorização para Conduzir Ciclomotor (ACC) e CNH. Apenas os habilitados na categoria A, além dos titulares de ACC, podem conduzir ciclomotores.',
    ],
    decorar: ['Formação de condutores hoje: Res. CONTRAN 1.020/2025 (revogou a 789/2020).', 'Documentos: PPD, ACC e CNH.', 'Autoescola opcional; exames obrigatórios.'],
    pegadinhas: ['Citar a Res. 789/2020 como vigente.', 'Dizer que, com a nova regra, o exame prático foi extinto.'],
    leis: [RES1020, CTB('arts. 140 a 160')],
  },
  {
    topicoId: 'cont-2',
    resumo: [
      'O curso de reciclagem é obrigatório (art. 268 do CTB) quando o condutor tiver o direito de dirigir suspenso, contribuir para sinistro grave (independentemente de processo judicial), for condenado por crime de trânsito ou, a qualquer tempo, puser em risco a segurança do trânsito. Nos três últimos casos, exige-se também avaliação psicológica.',
      'O condutor que exerce atividade remunerada pode fazer o curso preventivo de reciclagem ao atingir 30 pontos em 12 meses; concluído, os pontos são zerados para fins de suspensão (art. 261, § 5º).',
      'Cursos especializados são exigidos de condutores de transporte coletivo de passageiros, escolar, de emergência, de produtos perigosos e de mototaxista/motofretista (art. 145 e regulamentação do CONTRAN).',
    ],
    decorar: ['Reciclagem obrigatória: suspensão, sinistro grave, crime de trânsito, risco à segurança.', 'Curso preventivo: profissional com 30 pontos.'],
    pegadinhas: ['Dizer que reciclagem por sinistro grave depende de condenação judicial.'],
    leis: [CTB('arts. 145, 261 e 268'), RES1020],
  },
  {
    topicoId: 'cont-3',
    resumo: [
      'O DETRAN credencia as entidades que prestam serviços ligados ao processo de habilitação e ao veículo: CFCs, instrutores autônomos, clínicas de exames médicos e psicológicos, empresas estampadoras de placas e de vistoria, entre outras, sempre conforme as regras do CONTRAN.',
      'Pela Res. 969/2022, os fabricantes de placas são credenciados pelo órgão máximo executivo de trânsito da União (SENATRAN), e as estampadoras, pelos DETRAN.',
      'O credenciamento pode ser suspenso ou cassado quando a entidade descumprir as normas, após processo com ampla defesa.',
    ],
    decorar: ['Estampadora de placas: credenciada pelo DETRAN. Fabricante de placas: pela SENATRAN.'],
    pegadinhas: ['Trocar quem credencia fabricante e estampadora.'],
    leis: [RES969, RES1020],
  },
  {
    topicoId: 'cont-4',
    resumo: [
      'A Resolução CONTRAN 918/2022 consolida os procedimentos de aplicação das multas, a notificação da autuação e da penalidade, a defesa da autuação, a indicação do condutor infrator e a arrecadação.',
      'Notificação da Autuação (NA): dá ciência ao proprietário de que houve infração com o veículo. Traz o prazo para a defesa da autuação e para a indicação do condutor infrator, não inferior a 30 dias. Se não for expedida em 30 dias, o auto é arquivado.',
      'Notificação da Penalidade (NP): dá ciência da penalidade imposta, com prazo de recurso à JARI não inferior a 30 dias e a data de vencimento da multa.',
      'Fluxo: auto de infração → NA → defesa da autuação → NP → recurso à JARI → recurso ao CETRAN. Encerram a instância administrativa: o julgamento do último recurso, a falta de recurso no prazo ou o pagamento com reconhecimento da infração sem defesa nem recurso (art. 290 do CTB).',
    ],
    decorar: ['NA → defesa (≥ 30 dias) → NP → JARI (≥ 30 dias) → CETRAN (30 dias).', 'Encerramento da instância: art. 290.'],
    pegadinhas: ['Dizer que a defesa da autuação é julgada pela JARI: é analisada pela autoridade de trânsito; a JARI julga o recurso contra a penalidade.'],
    leis: [RES918, CTB('arts. 280 a 290')],
  },
  {
    topicoId: 'cont-5',
    resumo: [
      'A suspensão e a cassação exigem processo administrativo com decisão fundamentada e ampla defesa (art. 265 do CTB). O condutor é notificado, apresenta defesa e pode recorrer à JARI e ao CETRAN.',
      'Cumprida a suspensão e feito o curso de reciclagem, o documento é devolvido (art. 261, § 2º). Dirigir com o direito suspenso gera cassação (art. 263, I) e é crime (art. 307).',
      'Cassada a CNH, o condutor só pode pedir reabilitação depois de 2 anos, refazendo todos os exames (art. 263, § 2º).',
    ],
    decorar: ['Suspensão/cassação: processo com ampla defesa (art. 265).', 'Reabilitação: 2 anos após a cassação.'],
    pegadinhas: ['Dizer que a suspensão pode ser imposta sem processo, direto no auto de infração.'],
    leis: [CTB('arts. 261 a 268 e 307')],
  },
  {
    topicoId: 'cont-6',
    resumo: [
      'RENAINF (Registro Nacional de Infrações de Trânsito) reúne as infrações cometidas em todo o país, permitindo que a multa aplicada em um estado alcance veículo registrado em outro.',
      'RENAEST reúne as estatísticas nacionais de sinistros de trânsito, base para políticas de segurança viária. RENAVAM é o registro nacional de veículos e RENACH, o registro nacional de condutores habilitados.',
      'O RNPC (Registro Nacional Positivo de Condutores) lista os condutores sem infração com pontuação nos últimos 12 meses e serve de base para benefícios, como a renovação simplificada da CNH criada pela Lei 15.428/2026.',
    ],
    decorar: ['RENAINF: infrações. RENAEST: estatísticas de sinistros. RENAVAM: veículos. RENACH: condutores. RNPC: bons condutores.'],
    pegadinhas: ['Trocar RENAVAM (veículos) e RENACH (condutores).'],
    leis: [CTB('arts. 19, 268-A e 290')],
  },
  {
    topicoId: 'cont-7',
    resumo: [
      'Remoção é medida administrativa que leva o veículo ao depósito. Para a restituição, o proprietário quita as despesas de remoção e estada e regulariza o veículo.',
      'O veículo removido ou apreendido e não reclamado em 60 dias, contados do recolhimento, é avaliado e levado a leilão, preferencialmente eletrônico (art. 328). O valor arrecadado quita, na ordem legal, despesas e débitos do veículo, e o saldo fica à disposição do antigo proprietário.',
      'A modalidade de licitação para alienar bens móveis apreendidos é o leilão (Lei 14.133/2021, art. 6º, XL).',
    ],
    decorar: ['Leilão: 60 dias sem reclamação, contados do recolhimento (art. 328).'],
    pegadinhas: ['Usar 30 ou 90 dias no prazo do leilão.'],
    leis: [CTB('arts. 269, 271 e 328'), L14133('art. 6º, XL')],
  },
  {
    topicoId: 'cont-8',
    resumo: [
      'A Resolução CONTRAN 969/2022 disciplina as Placas de Identificação Veicular (PIV), padrão Mercosul. Todas as PIV têm QR Code com número de série e dados de rastreabilidade.',
      'O padrão Mercosul é obrigatório no primeiro emplacamento e em situações específicas previstas na resolução (como substituição por dano ou extravio). Fora delas, a troca da placa cinza antiga é opcional.',
      'Fabricantes de PIV são credenciados pela SENATRAN; estampadoras, pelos DETRAN. Há modelos para fabricante (PIV-Fab), experiência e coleção, entre outros.',
    ],
    decorar: ['PIV: Res. 969/2022; QR Code obrigatório; Mercosul no primeiro emplacamento.'],
    pegadinhas: ['Dizer que todos os veículos tinham prazo para trocar a placa cinza.'],
    leis: [RES969, CTB('art. 115')],
  },
  {
    topicoId: 'cont-9',
    resumo: [
      'A vistoria verifica a identificação do veículo (chassi, motor, placas) e os equipamentos obrigatórios. É exigida, entre outros casos, na transferência de propriedade, na mudança de município e na alteração de característica.',
      'Na transferência, o comprador tem 30 dias para pedir o novo CRV (art. 123, § 1º), e o vendedor deve comunicar a venda em 60 dias para não responder solidariamente pelas multas (art. 134). A Lei 15.153/2025 autorizou a transferência integralmente eletrônica.',
    ],
    decorar: ['Comprador: 30 dias. Vendedor: 60 dias.'],
    pegadinhas: ['Dizer que a comunicação de venda isenta o vendedor de multas anteriores à venda.'],
    leis: [CTB('arts. 123 e 134'), L15153],
  },

  // =================== DIREITO CONSTITUCIONAL E ADMINISTRATIVO ===================
  {
    topicoId: 'dir-1',
    resumo: [
      'Fundamentos da República (art. 1º): soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Todo o poder emana do povo, que o exerce por representantes eleitos ou diretamente.',
      'Os Poderes são Legislativo, Executivo e Judiciário, independentes e harmônicos (art. 2º).',
      'Objetivos fundamentais (art. 3º): construir sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e a marginalização e reduzir as desigualdades; promover o bem de todos sem preconceitos. Dica: objetivos começam com verbos.',
    ],
    decorar: ['Fundamentos: SO-CI-DI-VA-PLU.', 'Objetivos: verbos (construir, garantir, erradicar, promover).'],
    pegadinhas: ['Colocar "garantir o desenvolvimento nacional" como fundamento: é objetivo.', 'Colocar "pluralismo partidário": o fundamento é pluralismo POLÍTICO.'],
    leis: [CF('arts. 1º a 4º')],
  },
  {
    topicoId: 'dir-2',
    resumo: [
      'O art. 5º garante a brasileiros e estrangeiros residentes a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade.',
      'Remédios constitucionais: habeas corpus (liberdade de locomoção); habeas data (conhecer ou retificar dados pessoais em bancos públicos); mandado de segurança (direito líquido e certo não amparado por HC ou HD, contra ilegalidade ou abuso de autoridade); mandado de injunção (falta de norma regulamentadora que inviabilize direito); ação popular (anular ato lesivo ao patrimônio público, à moralidade, ao meio ambiente e ao patrimônio histórico e cultural).',
      'HC e HD são gratuitos. Na ação popular, o autor é isento de custas e sucumbência, salvo comprovada má-fé. Mandado de segurança: prazo decadencial de 120 dias (Lei 12.016/2009).',
    ],
    decorar: ['Gratuitos: HC e HD.', 'Ação popular: qualquer cidadão; isento salvo má-fé.', 'MS: 120 dias.'],
    pegadinhas: ['Usar mandado de segurança para obter dados pessoais: o certo é habeas data.', 'Dizer que pessoa jurídica pode propor ação popular: só o cidadão.'],
    leis: [CF('art. 5º')],
  },
  {
    topicoId: 'dir-3',
    resumo: [
      'A Federação é formada pela União, Estados, DF e Municípios, todos autônomos (art. 18).',
      'Compete privativamente à União legislar sobre trânsito e transporte (art. 22, XI). Por isso o CTB é lei federal e os estados não podem criar infrações de trânsito.',
      'É competência comum de todos os entes estabelecer e implantar política de educação para a segurança do trânsito (art. 23, XII).',
    ],
    decorar: ['Legislar sobre trânsito: privativa da União (art. 22, XI).', 'Educação para segurança do trânsito: comum (art. 23, XII).'],
    pegadinhas: ['Dizer que legislar sobre trânsito é competência concorrente.'],
    leis: [CF('arts. 18 a 24')],
  },
  {
    topicoId: 'dir-4',
    resumo: [
      'Princípios expressos (art. 37, caput): Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE). Na Administração, legalidade significa fazer apenas o que a lei autoriza.',
      'Princípios implícitos (reconhecidos pela doutrina e jurisprudência): supremacia e indisponibilidade do interesse público, razoabilidade, proporcionalidade, autotutela, continuidade do serviço público, segurança jurídica, motivação.',
      'Concurso público: validade de até 2 anos, prorrogável uma vez por igual período (art. 37, III).',
    ],
    decorar: ['LIMPE.', 'Concurso: até 2 anos + 1 prorrogação por igual período.'],
    pegadinhas: ['Colocar razoabilidade ou supremacia do interesse público como expressos no art. 37.', 'Dizer que o concurso pode ser prorrogado mais de uma vez.'],
    leis: [CF('art. 37')],
  },
  {
    topicoId: 'dir-5',
    resumo: [
      'Elementos do ato administrativo: competência, finalidade, forma, motivo e objeto. Competência, finalidade e forma são, em regra, vinculados; motivo e objeto formam o mérito nos atos discricionários.',
      'Atributos: presunção de legitimidade (o ato vale até prova em contrário), imperatividade (impõe obrigações unilateralmente), autoexecutoriedade (executa sem ordem judicial) e tipicidade.',
      'Anulação: por ilegalidade, pela Administração ou pelo Judiciário, com efeitos retroativos (ex tunc). Revogação: por conveniência e oportunidade, só pela Administração, sem retroagir (ex nunc). Súmula 473 do STF. Vícios sanáveis de competência e forma admitem convalidação.',
    ],
    decorar: ['Elementos: COM-FI-FOR-M-OB.', 'Atributos: PATI.', 'Anula: ilegal, ex tunc. Revoga: inconveniente, ex nunc.'],
    pegadinhas: ['Dizer que o Judiciário revoga atos de outro Poder.', 'Dizer que vício de finalidade pode ser convalidado.'],
    leis: [L9784('arts. 53 a 55')],
  },
  {
    topicoId: 'dir-6',
    resumo: [
      'Agentes públicos é o gênero: agentes políticos, servidores (estatutários, empregados públicos e temporários) e particulares em colaboração.',
      'Estabilidade (art. 41): após 3 anos de efetivo exercício, com avaliação especial de desempenho. O estável só perde o cargo por sentença judicial transitada em julgado, processo administrativo com ampla defesa ou avaliação periódica de desempenho, na forma de lei complementar.',
      'Acumulação de cargos é proibida, salvo, com compatibilidade de horários: dois de professor; um de professor com outro técnico ou científico; dois de profissionais de saúde com profissão regulamentada (art. 37, XVI).',
    ],
    decorar: ['Estabilidade: 3 anos + avaliação especial.', 'Acumulações lícitas: 2 professor; professor + técnico/científico; 2 saúde.'],
    pegadinhas: ['Confundir estágio probatório/estabilidade com 2 anos.'],
    leis: [CF('arts. 37 a 41')],
  },
  {
    topicoId: 'dir-7',
    resumo: [
      'Poderes administrativos: hierárquico (organizar, ordenar e rever a atuação dos subordinados), disciplinar (punir servidores e quem tem vínculo especial com a Administração), regulamentar (editar normas para fiel execução da lei) e de polícia (condicionar e restringir direitos individuais em favor do interesse público).',
      'O poder de polícia tem ciclo: ordem, consentimento (licenças, autorizações), fiscalização e sanção. A fiscalização de trânsito e a aplicação de multa são exemplos típicos.',
      'Abuso de poder: excesso de poder (age além da competência) ou desvio de finalidade (age com fim diverso do previsto em lei).',
    ],
    decorar: ['Ciclo de polícia: ordem, consentimento, fiscalização, sanção.', 'Abuso = excesso (competência) ou desvio (finalidade).'],
    pegadinhas: ['Chamar a multa de trânsito de poder disciplinar: o motorista não tem vínculo especial com a Administração.'],
    leis: [CF('art. 84, IV')],
  },
  {
    topicoId: 'dir-8',
    resumo: [
      'As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o regresso contra o responsável nos casos de dolo ou culpa (art. 37, § 6º).',
      'Teoria do risco administrativo: responsabilidade objetiva (independe de culpa), mas admite excludentes como culpa exclusiva da vítima, caso fortuito e força maior. A culpa concorrente da vítima reduz a indenização.',
      'O agente responde em ação regressiva, de forma subjetiva (precisa haver dolo ou culpa).',
    ],
    decorar: ['Estado: objetiva. Agente: subjetiva, em regresso.'],
    pegadinhas: ['Dizer que a vítima precisa provar culpa do servidor.', 'Dizer que a teoria adotada é a do risco integral.'],
    leis: [CF('art. 37, § 6º')],
  },
  {
    topicoId: 'dir-9',
    resumo: [
      'O processo administrativo garante contraditório e ampla defesa (CF, art. 5º, LV). Como referência, a Lei federal 9.784/1999 prevê: recurso em 10 dias, decisão do recurso em até 30 dias, tramitação por no máximo três instâncias, e prazo de 5 anos para a Administração anular atos favoráveis ao destinatário, salvo má-fé.',
      'No processo de trânsito, os prazos específicos são os do CTB (defesa e recurso de no mínimo 30 dias).',
    ],
    decorar: ['Lei 9.784: recurso 10 dias; decisão 30 dias; 3 instâncias; anulação em 5 anos.'],
    pegadinhas: ['Aplicar os 10 dias da Lei 9.784 ao recurso de multa de trânsito: no CTB o prazo é de no mínimo 30 dias.'],
    leis: [CF('art. 5º, LIV e LV'), L9784('arts. 54, 56 a 59')],
  },

  // =================== LICITAÇÕES ===================
  {
    topicoId: 'lic-1',
    resumo: [
      'A Lei 14.133/2021 lista os princípios (art. 5º), entre eles: legalidade, impessoalidade, moralidade, publicidade, eficiência, interesse público, probidade, igualdade, planejamento, transparência, eficácia, segregação de funções, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável.',
      'Os agentes que atuam nas contratações devem ser, preferencialmente, servidores efetivos ou empregados públicos dos quadros permanentes (art. 7º). Já o agente de contratação, que conduz a licitação, é designado pela autoridade competente entre servidores efetivos ou empregados públicos dos quadros permanentes (art. 8º). No pregão, chama-se pregoeiro. No diálogo competitivo, a condução é por comissão de contratação de no mínimo 3 servidores efetivos ou empregados públicos.',
    ],
    decorar: ['Agentes em geral: preferencialmente efetivos (art. 7º). Agente de contratação: entre efetivos ou empregados permanentes (art. 8º).', 'Comissão do diálogo competitivo: mínimo 3 membros.', 'Princípio novo de destaque: segregação de funções e planejamento.'],
    pegadinhas: ['Trocar a regra geral do art. 7º ("preferencialmente") pela do agente de contratação do art. 8º.'],
    leis: [L14133('arts. 5º a 10')],
  },
  {
    topicoId: 'lic-2',
    resumo: [
      'A fase preparatória é marcada pelo planejamento: documento de formalização de demanda, estudo técnico preliminar (ETP), termo de referência ou projeto básico, orçamento estimado, matriz de riscos quando cabível e minuta do edital (arts. 18 e seguintes).',
      'Fases da licitação (art. 17): preparatória; divulgação do edital; apresentação de propostas e lances; julgamento; habilitação; recursal; homologação. A habilitação vem depois do julgamento; a inversão é possível, motivadamente, se prevista no edital.',
      'Os atos são publicados no Portal Nacional de Contratações Públicas (PNCP).',
    ],
    decorar: ['Ordem: preparação → edital → propostas/lances → julgamento → habilitação → recurso → homologação.'],
    pegadinhas: ['Colocar a habilitação antes do julgamento como regra (era a regra da lei antiga).'],
    leis: [L14133('arts. 17 a 27 e 174')],
  },
  {
    topicoId: 'lic-3',
    resumo: [
      'Modalidades (art. 28): pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e convite foram extintos. É vedado criar outras modalidades ou combiná-las.',
      'Pregão: obrigatório para bens e serviços comuns (inclusive serviços comuns de engenharia), com critério de menor preço ou maior desconto. Concorrência: bens e serviços especiais e obras e serviços de engenharia. Concurso: trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor. Leilão: alienação de imóveis ou móveis inservíveis ou apreendidos, a quem der o maior lance. Diálogo competitivo: contratações de inovação ou soluções complexas, com diálogos com licitantes previamente selecionados.',
      'Procedimentos auxiliares (art. 78) não são modalidades: credenciamento, pré-qualificação, procedimento de manifestação de interesse, sistema de registro de preços e registro cadastral.',
    ],
    decorar: ['5 modalidades: pregão, concorrência, concurso, leilão, diálogo competitivo.', 'Auxiliares: credenciamento, pré-qualificação, PMI, SRP, registro cadastral.'],
    pegadinhas: ['Listar convite ou tomada de preços.', 'Tratar credenciamento ou SRP como modalidade.'],
    leis: [L14133('arts. 6º, XXXVIII a XLII, 28 a 32 e 78')],
  },
  {
    topicoId: 'lic-4',
    resumo: [
      'Critérios de julgamento (art. 33): menor preço; maior desconto; melhor técnica ou conteúdo artístico; técnica e preço; maior lance (leilão); maior retorno econômico.',
      'O pregão admite só menor preço ou maior desconto. O concurso usa melhor técnica ou conteúdo artístico. O maior retorno econômico é usado em contratos de eficiência, em que a remuneração é percentual da economia gerada.',
    ],
    decorar: ['6 critérios: menor preço, maior desconto, melhor técnica/conteúdo artístico, técnica e preço, maior lance, maior retorno econômico.'],
    pegadinhas: ['Dizer que o pregão admite técnica e preço.'],
    leis: [L14133('arts. 33 a 39')],
  },
  {
    topicoId: 'lic-5',
    resumo: [
      'Inexigibilidade (art. 74): quando a competição é inviável. Exemplos: fornecedor exclusivo; artista consagrado pela crítica ou opinião pública, contratado diretamente ou por empresário exclusivo; serviços técnicos especializados de natureza predominantemente intelectual com profissional de notória especialização (vedada para publicidade); credenciamento; aquisição ou locação de imóvel cujas características tornem necessária a escolha.',
      'Dispensa (art. 75): a competição é possível, mas a lei permite não licitar. Exemplos: pequeno valor (limites atualizados anualmente por decreto); licitação deserta ou fracassada, mantidas as condições; emergência ou calamidade, com contrato de no máximo 1 ano, vedada a prorrogação e a recontratação da mesma empresa.',
      'Licitação dispensada (art. 76) é a alienação de bens em hipóteses que a própria lei já dispensa.',
    ],
    decorar: ['Inexigível = inviável (rol exemplificativo). Dispensável = possível, mas a lei permite (rol taxativo).', 'Emergência: até 1 ano, sem prorrogação.'],
    pegadinhas: ['Classificar fornecedor exclusivo como dispensa.', 'Dizer que contrato emergencial pode ser prorrogado.'],
    leis: [L14133('arts. 72 a 76')],
  },
  {
    topicoId: 'lic-6',
    resumo: [
      'Duração: serviços e fornecimentos contínuos podem ter contratos de até 5 anos, prorrogáveis até 10 anos (arts. 106 e 107). A duração deve respeitar a disponibilidade orçamentária.',
      'Alterações unilaterais (art. 125): o contratado é obrigado a aceitar acréscimos ou supressões de até 25% do valor inicial atualizado; no caso de reforma de edifício ou equipamento, até 50% para acréscimos.',
      'Garantia (arts. 96 a 99): pode ser exigida no edital, em regra até 5% do valor do contrato, podendo chegar a 10% justificadamente; em obras e serviços de engenharia de grande vulto, até 30% com seguro-garantia com cláusula de retomada. Modalidades: caução em dinheiro ou títulos da dívida pública, seguro-garantia e fiança bancária, à escolha do contratado.',
    ],
    decorar: ['Contínuos: 5 anos, até 10.', 'Acréscimo/supressão: 25%; reforma: 50% (acréscimo).', 'Garantia: 5% (até 10%); grande vulto de engenharia até 30%.'],
    pegadinhas: ['Dizer que a Administração escolhe a modalidade de garantia: quem escolhe é o contratado.'],
    leis: [L14133('arts. 89 a 136')],
  },
  {
    topicoId: 'lic-7',
    resumo: [
      'Sanções (art. 156): advertência; multa; impedimento de licitar e contratar; declaração de inidoneidade para licitar ou contratar.',
      'Impedimento: até 3 anos, no âmbito da Administração do ente que aplicou. Inidoneidade: de 3 a 6 anos, alcança todos os entes federativos. A multa não pode ser inferior a 0,5% nem superior a 30% do valor do contrato.',
      'A aplicação de sanção exige processo com defesa; a de impedimento e inidoneidade, processo de responsabilização conduzido por comissão de 2 ou mais servidores estáveis.',
    ],
    decorar: ['Impedimento: até 3 anos, só o ente que aplicou.', 'Inidoneidade: 3 a 6 anos, todos os entes.', 'Multa: 0,5% a 30%.'],
    pegadinhas: ['Inverter o alcance (impedimento x inidoneidade).', 'Dizer que a inidoneidade vale por até 2 ou 5 anos.'],
    leis: [L14133('arts. 155 a 163')],
  },

  // =================== LÍNGUA PORTUGUESA ===================
  {
    topicoId: 'port-1',
    resumo: [
      'A FCC separa duas operações: compreender (o que o texto diz, de forma explícita) e interpretar (o que se pode concluir com segurança a partir dele). A resposta certa está sempre ancorada no texto; o conhecimento de mundo do candidato não conta.',
      'Os três erros que a banca usa para montar alternativas falsas: extrapolação (afirma além do que o texto permite), redução (toma uma parte pelo todo ou ignora uma ressalva do autor) e contradição (afirma o oposto do texto).',
      'Questões de vocabulário pedem o sentido da palavra no contexto, não no dicionário. Substitua a palavra pela alternativa e leia a frase inteira: se o sentido ou a correção gramatical mudar, a alternativa está errada.',
      'Coesão referencial: pronomes, sinônimos e expressões retomam termos anteriores (anáfora) ou anunciam termos seguintes (catáfora). Pergunta típica: "o pronome X refere-se a...". Volte ao texto e teste a substituição.',
      'Conectivos indicam a relação lógica entre as ideias (oposição, causa, conclusão, concessão). Identificar o conectivo é o caminho mais rápido para responder questões sobre a estrutura argumentativa do texto.',
    ],
    decorar: [
      'Alternativa errada típica: extrapola, reduz ou contradiz o texto.',
      'Palavras absolutas (sempre, nunca, todos, apenas, exclusivamente) costumam marcar alternativas falsas.',
      'Sentido no contexto: substitua e releia a frase toda.',
      'Anáfora retoma o que veio antes; catáfora anuncia o que vem depois.',
    ],
    pegadinhas: [
      'Alternativa verdadeira no mundo real, mas que o texto não afirma.',
      'Atribuir ao autor uma opinião que ele apenas cita de outra pessoa.',
      'Ignorar um "embora" ou "ainda que" que relativiza a ideia principal.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-2',
    resumo: [
      'Regras gerais de acentuação: todas as proparoxítonas são acentuadas (lâmpada, público). Oxítonas são acentuadas quando terminam em a(s), e(s), o(s), em, ens (sofá, você, avô, também, parabéns). Monossílabos tônicos terminados em a(s), e(s), o(s) também (pá, pé, nós).',
      'Paroxítonas são acentuadas quando terminam em l, n, r, x, ps, ã(s), ão(s), i(s), us, um, uns e ditongo oral (útil, hífen, caráter, tórax, bíceps, órfã, órgão, júri, vírus, álbum, história). Não se acentuam as terminadas em a(s), e(s), o(s), em, ens (casa, item, itens).',
      'Mudanças do Acordo Ortográfico (Decreto 6.583/2008, obrigatório desde 2016): caiu o acento dos ditongos abertos éi e ói nas paroxítonas (ideia, assembleia, heroico, joia), mas ele continua nas oxítonas e monossílabos (papéis, herói, dói). Caiu o acento dos hiatos oo e ee (voo, enjoo, creem, leem, veem, deem). Caiu o trema (frequente, linguiça), mantido só em nomes próprios estrangeiros.',
      'Caiu o acento do i e do u tônicos depois de ditongo em paroxítonas (feiura, baiuca), mas permanece em oxítonas (Piauí, tuiuiú). Hiatos com i e u tônicos isolados continuam acentuados (saída, saúde, país).',
      'Acentos diferenciais que ficaram: pôr (verbo) x por (preposição); pôde (passado) x pode (presente); têm e vêm (plural) x tem e vem (singular), com derivados (detêm, intervêm). Saíram: para (verbo), pelo, polo, pera. Fôrma é facultativo.',
    ],
    decorar: [
      'Ideia, assembleia, heroico, joia: sem acento. Papéis, herói, chapéu: com acento.',
      'Voo, enjoo, creem, leem, veem, deem: sem acento.',
      'Têm/vêm = plural; detém/detêm, intervém/intervêm.',
      'Diferenciais vivos: pôr e pôde (obrigatórios); fôrma (facultativo).',
    ],
    pegadinhas: [
      'Dizer que "herói" perdeu o acento: só as paroxítonas com éi/ói perderam.',
      'Acentuar "item" e "hifens": paroxítonas terminadas em em/ens não levam acento (hífen leva, por terminar em n).',
      'Trocar "ele detém" por "eles detém".',
    ],
    leis: [ACORDO, VOLP],
  },
  {
    topicoId: 'port-3',
    resumo: [
      'Crase é a fusão da preposição "a" com o artigo feminino "a(s)" ou com o "a" inicial de aquele(s), aquela(s), aquilo e a qual/as quais. Só há crase quando um termo exige a preposição e o termo seguinte admite o artigo feminino.',
      'Teste prático: troque a palavra feminina por uma masculina. Se aparecer "ao", há crase (Fui à reunião / Fui ao encontro). Para lugares: "volto da" pede crase (Vou à Bahia, volto da Bahia); "volto de" não pede (Vou a São Luís, volto de São Luís).',
      'Crase obrigatória: locuções femininas adverbiais, prepositivas e conjuntivas (às vezes, à noite, à custa de, à medida que); horas determinadas (às 14h); expressão "à moda de", mesmo implícita (bife à milanesa).',
      'Crase proibida: antes de palavra masculina, de verbo, de pronomes pessoais e da maioria dos de tratamento (a Vossa Senhoria), de pronomes indefinidos (a qualquer pessoa), de artigo indefinido (a uma pessoa), entre palavras repetidas (cara a cara) e quando o "a" no singular antecede palavra no plural (a pessoas estranhas).',
      'Crase facultativa: antes de pronome possessivo feminino no singular (à/a minha chefe), antes de nome próprio feminino de pessoa (à/a Maria) e depois de "até" (até à/a porta). Casos especiais: "casa" e "terra" sem determinante não recebem crase (voltou a casa; desceu a terra, oposto a bordo); "distância" só recebe quando determinada (à distância de 50 metros).',
    ],
    decorar: [
      'Troque por masculino: deu "ao", tem crase.',
      'Vou à / volto da = crase. Vou a / volto de = sem crase.',
      'Sempre: às vezes, à medida que, à custa de, às 10h, à moda de.',
      'Nunca: antes de masculino, verbo, indefinido, "uma", palavras repetidas, "a" + plural.',
      'Facultativa: possessivo feminino singular, nome de mulher, depois de "até".',
    ],
    pegadinhas: [
      'Crase antes de verbo ("começou à chover").',
      '"Refiro-me a esta proposta": demonstrativo "esta" não aceita artigo, então não há crase.',
      '"Entregou o documento àquele servidor": aqui a crase é obrigatória (a + aquele).',
      '"Chegou à casa dos pais": com determinante, "casa" recebe crase.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-4',
    resumo: [
      'São dez as classes de palavras: substantivo, adjetivo, artigo, numeral, pronome, verbo (variáveis) e advérbio, preposição, conjunção e interjeição (invariáveis). A FCC cobra principalmente a classe de uma palavra no contexto, pois a mesma forma muda de classe conforme o uso.',
      'O "que" pode ser pronome relativo (retoma um termo e pode ser trocado por "o qual"), conjunção integrante (inicia oração que funciona como substantivo e pode ser trocada por "isso"), conjunção consecutiva, causal ou comparativa, advérbio de intensidade (Que difícil!) e substantivo (um quê de mistério, com acento).',
      'O "se" pode ser pronome apassivador (com verbo transitivo direto: Vendem-se casas), índice de indeterminação do sujeito (com verbo intransitivo, de ligação ou transitivo indireto: Precisa-se de técnicos), pronome reflexivo (Ele se feriu), conjunção condicional e conjunção integrante (Não sei se virá).',
      'Termos da oração: sujeito, predicado, objeto direto (sem preposição obrigatória), objeto indireto (com preposição exigida pelo verbo), complemento nominal (completa substantivo abstrato, adjetivo ou advérbio), adjunto adnominal, adjunto adverbial, predicativo, agente da passiva, aposto e vocativo.',
      'Complemento nominal x adjunto adnominal: com substantivo abstrato, se o termo preposicionado é paciente, é complemento nominal (a defesa do réu, o réu foi defendido); se é agente ou possuidor, é adjunto adnominal (a defesa do advogado, o advogado defendeu).',
    ],
    decorar: [
      'Que relativo = "o qual". Que integrante = "isso".',
      'VTD + se = apassivador (verbo concorda). VTI/VI + se = indeterminação (verbo no singular).',
      'Paciente = complemento nominal. Agente/possuidor = adjunto adnominal.',
    ],
    pegadinhas: [
      '"Precisam-se de servidores": errado, com índice de indeterminação o verbo fica no singular.',
      '"Aluga-se salas": errado, com apassivador o verbo concorda com o sujeito (Alugam-se salas).',
      'Confundir aposto (sem pausa obrigatória quando especificativo) com vocativo (chamamento, sempre isolado).',
    ],
    leis: [],
  },
  {
    topicoId: 'port-5',
    resumo: [
      'Regra de ouro: não se separa por vírgula o sujeito do verbo, o verbo de seus complementos nem o nome de seu complemento nominal, ainda que o sujeito seja longo.',
      'Vírgula obrigatória: para isolar o vocativo, o aposto explicativo, expressões explicativas (isto é, ou seja, por exemplo), conjunções deslocadas (porém, contudo, portanto, no meio da oração), orações adjetivas explicativas e a elipse de um verbo (Eu prefiro café; ela, chá).',
      'Adjunto adverbial deslocado (no início ou no meio da frase): vírgula obrigatória quando longo e facultativa quando curto (Ontem, saímos cedo / Ontem saímos cedo).',
      'Oração adjetiva restritiva (sem vírgula) limita o sentido; explicativa (entre vírgulas) generaliza. "Os servidores que faltaram foram advertidos" (só alguns) x "Os servidores, que faltaram, foram advertidos" (todos faltaram). A FCC pergunta se a retirada ou inclusão das vírgulas altera o sentido: altera.',
      'Antes de "e": em regra não se usa vírgula, mas ela é admitida quando os sujeitos são diferentes, em polissíndeto (e... e... e) ou quando o "e" tem valor adversativo. Ponto e vírgula separa itens longos ou orações que já têm vírgulas; dois-pontos anunciam explicação, enumeração ou citação.',
    ],
    decorar: [
      'Nunca: vírgula entre sujeito e verbo, nem entre verbo e complemento.',
      'Sempre: vocativo, aposto explicativo, conjunção intercalada, elipse do verbo.',
      'Adjunto adverbial deslocado curto: vírgula facultativa.',
      'Restritiva sem vírgula; explicativa com vírgula; trocar uma pela outra muda o sentido.',
    ],
    pegadinhas: [
      'Vírgula depois de sujeito longo ("Os candidatos aprovados na primeira fase do concurso, serão convocados").',
      'Afirmar que tirar as vírgulas de uma oração adjetiva "mantém o sentido".',
      'Considerar obrigatória a vírgula em adjunto adverbial curto anteposto.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-6',
    resumo: [
      'Concordância verbal: o verbo concorda com o núcleo do sujeito em número e pessoa. Sujeito composto anteposto leva o verbo ao plural; posposto, o verbo pode ir ao plural ou concordar com o núcleo mais próximo (Chegaram/Chegou o diretor e os técnicos).',
      'Verbos impessoais ficam na 3ª pessoa do singular: "haver" no sentido de existir ou de tempo decorrido (Houve problemas; Há anos não o vejo) e "fazer" indicando tempo (Faz dois meses). Em locução verbal, o auxiliar também fica no singular (Deve haver vagas; Vai fazer dez anos). "Existir" é pessoal: Existem vagas.',
      'Com "se": verbo transitivo direto concorda com o sujeito paciente (Analisaram-se os recursos); transitivo indireto fica no singular (Trata-se de casos graves). Expressões partitivas (a maioria de, grande parte de) admitem singular ou plural (A maioria dos candidatos faltou/faltaram).',
      'Concordância nominal: o adjetivo concorda com o substantivo. Anteposto a dois ou mais substantivos, concorda com o mais próximo; posposto, concorda com o mais próximo ou vai ao plural.',
      'Palavras que variam ou não: "anexo", "incluso", "obrigado", "mesmo", "próprio" e "quite" concordam com o termo a que se referem; "meio" (advérbio, = um pouco), "bastante" (advérbio), "menos" e "alerta" são invariáveis; "é proibido entrada" (sem artigo, invariável) x "é proibida a entrada" (com artigo, concorda).',
    ],
    decorar: [
      'Haver = existir: singular (Houve falhas; Deve haver soluções).',
      'Faz/Vai fazer + tempo: singular.',
      'Analisam-se os processos (VTD) x Trata-se de processos (VTI).',
      'Seguem anexas as cópias; Ela ficou meio nervosa; Elas estão quites.',
      'É necessário paciência x É necessária a paciência.',
    ],
    pegadinhas: [
      '"Haviam muitos candidatos": errado. "Haviam saído" (auxiliar de tempo composto) está certo.',
      '"Devem existir vagas" está certo; "Devem haver vagas", errado.',
      '"Ela estava meia cansada": errado, "meio" advérbio não varia.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-7',
    resumo: [
      'Regência é a relação entre um termo e seus complementos. Verbos que mais caem na FCC: assistir (ver, presenciar) é transitivo indireto, pede "a" (assistiu à audiência); no sentido de ajudar, é transitivo direto (o médico assistiu o paciente). Aspirar (desejar) e visar (pretender) pedem "a"; no sentido de cheirar e de mirar ou rubricar, são diretos.',
      'Preferir pede "a" e não admite "mais" nem "do que" (Prefiro trabalhar a ficar parado). Obedecer e desobedecer pedem "a". Implicar (acarretar) é direto (A falta implica sanção). Chegar e ir pedem "a" (Chegou ao órgão), não "em". Proceder (dar início, realizar) pede "a" (procedeu à vistoria).',
      'Esquecer e lembrar: sem pronome são diretos (Esqueci o prazo); pronominais pedem "de" (Esqueci-me do prazo). Pagar e perdoar: a coisa é objeto direto, a pessoa é objeto indireto (Pagou a multa ao órgão). Informar, avisar, comunicar: informa-se algo a alguém ou alguém de algo, mas nunca as duas pessoas ou as duas coisas.',
      'Pronome relativo herda a preposição exigida pelo verbo da oração que ele inicia: "o cargo a que aspiro", "o processo de que dependo", "a norma com que concordo", "a audiência a que assisti".',
      'Regência nominal: acessível a, apto a/para, favorável a, compatível com, residente em, ansioso por, obediência a, preferência por. "Residente e domiciliado em" (nunca "à").',
    ],
    decorar: [
      'Assistir (ver) a; aspirar (desejar) a; visar (pretender) a; obedecer a.',
      'Preferir A a B (sem "mais", sem "do que").',
      'Implicar (acarretar): direto. Chegar/ir a, não "em".',
      'Esqueci o prazo / Esqueci-me do prazo.',
      'Relativo + preposição do verbo: "o filme a que assisti".',
    ],
    pegadinhas: [
      '"Assistimos o jogo": errado no padrão formal (assistimos ao jogo).',
      '"Prefiro mais estudar do que dormir": duplo erro.',
      '"O cargo que aspiro": falta a preposição (a que aspiro).',
      '"Implica em prejuízo": no sentido de acarretar, é sem preposição.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-8',
    resumo: [
      'Coordenação une orações independentes sintaticamente. Coordenadas sindéticas: aditivas (e, nem, não só... mas também), adversativas (mas, porém, contudo, todavia, entretanto, no entanto), alternativas (ou... ou, ora... ora), conclusivas (logo, portanto, por isso, pois depois do verbo) e explicativas (pois antes do verbo, porque, que).',
      'Subordinação: uma oração exerce função na outra. Substantivas (funcionam como sujeito, objeto, complemento nominal, predicativo ou aposto, geralmente com "que" ou "se" integrantes); adjetivas (iniciadas por pronome relativo, restritivas ou explicativas); adverbiais (circunstância).',
      'Adverbiais e seus conectivos: causais (porque, como no início, já que, visto que, uma vez que); concessivas (embora, ainda que, conquanto, posto que, mesmo que, com verbo no subjuntivo); condicionais (se, caso, desde que + subjuntivo, contanto que); conformativas (conforme, consoante, segundo, como); consecutivas (tão... que, de modo que); finais (para que, a fim de que); proporcionais (à proporção que, à medida que); temporais (quando, assim que, logo que).',
      'A questão clássica da FCC: substituir um conectivo sem alterar o sentido e a correção. É preciso manter a relação lógica e ajustar o modo verbal: "Embora estivesse cansado" pode virar "Ainda que estivesse cansado", mas não "Porque estava cansado".',
      'Cuidado com conectivos de sentido próximo: "à medida que" é proporcional; "na medida em que" é causal. "Posto que" é concessivo (= embora), não causal. "Porquanto" é causal ou explicativo.',
    ],
    decorar: [
      'Mas, porém, contudo, todavia, entretanto, no entanto: adversativas (oposição, oração independente).',
      'Embora, conquanto, posto que, ainda que, mesmo que: concessivas (+ subjuntivo).',
      'Conforme, consoante, segundo: conformativas.',
      '"Pois" antes do verbo = explicativa; depois do verbo, entre vírgulas = conclusiva.',
      'À medida que = proporção; na medida em que = causa.',
    ],
    pegadinhas: [
      'Trocar "embora" por "porém" sem reescrever: muda de concessiva para adversativa e exige indicativo.',
      'Tratar "posto que" como causal.',
      'Substituir "à medida que" por "na medida em que" como se fossem sinônimos.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-9',
    resumo: [
      'Na reescrita, a FCC pergunta se a nova redação mantém o sentido original e a correção gramatical. Os dois testes são independentes: uma frase pode ser correta e mudar o sentido, ou manter o sentido com erro gramatical.',
      'Voz ativa para passiva: o objeto direto vira sujeito paciente, o verbo vai para ser + particípio no mesmo tempo e modo do verbo original, e o sujeito vira agente da passiva. "O DETRAN emitiu as licenças" = "As licenças foram emitidas pelo DETRAN" = "Emitiram-se as licenças". Só verbo transitivo direto admite passiva.',
      'Discurso direto para indireto: presente vira pretérito imperfeito; pretérito perfeito vira mais-que-perfeito; futuro do presente vira futuro do pretérito; imperativo vira subjuntivo; eu/nós viram ele/eles; este, aqui e hoje viram aquele, ali e naquele dia.',
      'Substituição por pronome oblíquo: objeto direto vira o/a/os/as; objeto indireto de pessoa vira lhe/lhes. Depois de verbo terminado em r, s ou z, usa-se lo/la (analisá-lo); depois de som nasal, no/na (enviaram-no). Verbo transitivo indireto não aceita "o": "assistiu ao filme" vira "assistiu a ele", nunca "assistiu-o".',
      'Colocação pronominal: próclise obrigatória com palavra atrativa (não, nunca, que, quem, pronomes relativos e indefinidos, conjunções subordinativas, advérbios sem vírgula); não se inicia frase com pronome oblíquo átono no padrão formal; mesóclise com futuro do presente ou do pretérito sem atrativo (Far-se-á a vistoria); com particípio, nunca ênclise.',
    ],
    decorar: [
      'Passiva: OD vira sujeito; ser + particípio no tempo original; sujeito vira agente.',
      'Indireto: disse "vou" = disse que ia; disse "fui" = disse que fora/tinha ido; disse "irei" = disse que iria.',
      'Encontrar o documento = encontrá-lo; puseram o carimbo = puseram-no.',
      'Atrativos puxam o pronome: "Não se admite"; "que o encaminhou".',
      'Futuro sem atrativo: mesóclise (Realizar-se-á).',
    ],
    pegadinhas: [
      'Passiva com tempo verbal trocado ("emitiu" vira "eram emitidas").',
      '"Me informaram" no início de frase: incorreto no padrão formal.',
      '"Nunca vimo-lo": com advérbio atrativo, próclise (Nunca o vimos).',
      'Pronomizar objeto indireto com "o" ("obedeceu-o").',
    ],
    leis: [],
  },
  {
    topicoId: 'port-10',
    resumo: [
      'Figuras de palavra: metáfora (comparação implícita: "Aquele fiscal é uma muralha"); comparação ou símile (com conectivo: "forte como uma muralha"); metonímia (troca por relação de proximidade: autor pela obra, continente pelo conteúdo, parte pelo todo: "leu Machado", "bebeu um copo"); catacrese (metáfora já incorporada à língua por falta de termo próprio: "pé da mesa"); sinestesia (mistura de sentidos: "voz áspera").',
      'Figuras de pensamento: antítese (ideias opostas: "riso e choro"); paradoxo (ideias opostas na mesma afirmação, aparentemente absurda: "estar sozinho entre a multidão"); hipérbole (exagero); eufemismo (suavização: "partiu" por morreu); ironia (dizer o contrário do que se pensa); prosopopeia ou personificação (atribui ação humana a seres inanimados); gradação (ideias em sequência crescente ou decrescente).',
      'Figuras de construção: elipse (omissão de termo facilmente identificável); zeugma (omissão de termo já mencionado); pleonasmo (repetição de ideia; é figura quando expressivo e vício quando inútil, como "subir para cima"); polissíndeto (repetição de conjunção); assíndeto (ausência de conjunção); anáfora (repetição da mesma palavra no início de versos ou frases); hipérbato (inversão da ordem direta).',
      'Na prova, a FCC costuma pedir a figura em um trecho do texto ou o efeito de sentido produzido. Leia o trecho, descubra a relação entre as ideias (semelhança, proximidade, oposição, exagero) e então dê o nome.',
    ],
    decorar: [
      'Metáfora: semelhança sem conectivo. Comparação: com "como".',
      'Metonímia: proximidade (autor/obra, marca/produto, parte/todo).',
      'Antítese: opostos lado a lado. Paradoxo: opostos fundidos numa ideia ilógica.',
      'Zeugma: omite termo já dito. Elipse: omite termo não dito, mas subentendido.',
    ],
    pegadinhas: [
      'Chamar de metáfora uma comparação com "como".',
      'Confundir antítese com paradoxo.',
      'Tratar todo pleonasmo como erro: o pleonasmo literário é recurso de estilo.',
    ],
    leis: [],
  },
  {
    topicoId: 'port-11',
    resumo: [
      'A referência das bancas é o Manual de Redação da Presidência da República, 3ª edição (2018). Atributos da redação oficial: clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e uso da norma padrão da língua.',
      'A 3ª edição unificou os expedientes no padrão ofício: aviso e memorando deixaram de existir como tipos próprios, e todos passaram a ser chamados de ofício. Partes do documento: cabeçalho, identificação do expediente (tipo, número, ano e sigla), local e data (Brasília, 2 de março de 2026.), endereçamento, assunto, texto, fecho, assinatura (nome e cargo).',
      'O texto tem introdução (apresenta o assunto, sem fórmulas como "Tenho a honra de"), desenvolvimento e conclusão. Fechos: "Respeitosamente" para autoridades de hierarquia superior; "Atenciosamente" para autoridades de mesma hierarquia ou inferior.',
      'Pronomes de tratamento levam o verbo e os possessivos para a 3ª pessoa (Vossa Senhoria está ciente de seus prazos). Usa-se "Vossa" ao falar com a autoridade e "Sua" ao falar dela. Pelo Manual, "Vossa Excelência" cabe às altas autoridades dos três Poderes; o vocativo "Excelentíssimo Senhor" fica para os chefes de Poder; as demais autoridades recebem "Senhor" seguido do cargo. "Digníssimo" e "Ilustríssimo" estão abolidos, e "doutor" não é forma de tratamento, e sim título acadêmico.',
      'Decreto 9.758/2019: nas comunicações com agentes públicos do Executivo federal, o único pronome é "senhor" (ou senhora), sendo vedados Vossa Excelência, Vossa Senhoria, doutor, ilustre e digníssimo, ainda que abreviados. Não se aplica quando o interlocutor de outro Poder, órgão autônomo ou ente federativo exigir tratamento especial previsto em norma própria. A FCC cobra com mais frequência as regras do Manual.',
    ],
    decorar: [
      'Atributos: clareza, precisão, objetividade, concisão, coesão, coerência, impessoalidade, formalidade, padronização, norma padrão.',
      'Padrão ofício: aviso e memorando viraram "ofício".',
      'Respeitosamente = superior. Atenciosamente = mesma hierarquia ou inferior.',
      'Vossa (falo com) x Sua (falo de). Verbo sempre na 3ª pessoa.',
      'Decreto 9.758/2019: só "senhor" no Executivo federal.',
    ],
    pegadinhas: [
      '"Vossa Excelência deveis comparecer": o verbo vai para a 3ª pessoa (deve).',
      'Dizer que o memorando ainda é expediente próprio na 3ª edição do Manual.',
      'Usar "Atenciosamente" para o Presidente da República.',
      'Tratar "doutor" como pronome de tratamento.',
    ],
    leis: [MANUAL, D9758],
  },
]

export const aulaPorTopico = (id: string) => AULAS.find((a) => a.topicoId === id)
