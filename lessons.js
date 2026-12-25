const LESSONS = {
  "T1": {
    "tempo": "10-15 min",
    "objetivo": "O que é (e o que não é) estabelecimento agropecuário — tema nº 1 da prova.",
    "resumo": "Estabelecimento agropecuário é a unidade de produção/exploração de atividades agropecuárias, florestais ou aquícolas. A banca cobra muito a definição e os casos-limite: o que entra, o que não entra, e por quê.",
    "pontos": [
      "Definição independe de: tamanho da área, forma jurídica, localização (urbana/rural) e valor da produção.",
      "Precisa caracterizar unidade de produção (não é qualquer quintal).",
      "Produção de subsistência: É recenseável quando configura unidade de produção.",
      "Quintal/horta de lazer (só lazer/consumo eventual, sem unidade de produção): NÃO recenseável.",
      "Lavoura temporária: ciclo curto, precisa replantio (milho, feijão). Lavoura permanente: dura vários anos (café, cacau, fruta).",
      "Horticultura/floricultura: recenseável quando produção organizada.",
      "Aquicultura (criação de peixes/camarões em tanques/viveiros): recenseável.",
      "Pesque-pague: só é recenseável se houver criação/engorda de peixes. Só aluguel para pesca esportiva = NÃO.",
      "Não recenseável: cães/gatos/aves ornamentais, animais de laboratório; produção apenas de lazer.",
      "Propriedade rural ≠ estabelecimento agropecuário (propriedade é do dono; estabelecimento é unidade de produção)."
    ],
    "pegadinhas": [
      "Confundir subsistência com horta de lazer: subsistência pode ser recenseável; lazer não.",
      "Achar que tamanho pequeno não conta: conta sim.",
      "Achar que precisa CNPJ: não precisa.",
      "Pesque-pague sem criação/engorda: NÃO entra."
    ],
    "comoCai": "Cesgranrio gosta de situação prática: descreve um caso e pergunta se é recenseável. Responda pela definição da apostila.",
    "miniExercicio": "Pergunte-se: (1) tem atividade agro/florestal/aquícola? (2) é unidade de produção? (3) não é exceção (lazer/animal de estimação)? Se sim, sim, não -> recenseável."
  },
  "T2": {
    "tempo": "10-15 min",
    "objetivo": "Dominar setor censitário, situação/tipo e geocódigo.",
    "resumo": "Setor censitário é a menor unidade territorial de trabalho do recenseador. A prova confunde situação com tipo e cobra o geocódigo na ordem certa.",
    "pontos": [
      "Setor censitário = menor área/unidade territorial de coleta; base do trabalho de campo.",
      "Situação do setor: urbano ou rural (prioritariamente rural no Censo Agro).",
      "Tipo do setor: características especiais (quartel, alojamento, prisão, agrovila, agrupamento indígena, agrupamento quilombola etc.).",
      "Situação ≠ tipo (não são sinônimos).",
      "Aglomerado rural: domicílios distantes entre si até 50 m e o conjunto a mais de 1 km da cidade/vila.",
      "Geocódigo do setor (ordem): UF + Município + Distrito + Subdistrito + Setor.",
      "Massa d'água pode servir como referência/limite quando indicada no mapa/descritivo."
    ],
    "pegadinhas": [
      "Trocar ordem do geocódigo (UF vem primeiro).",
      "Marcar que situação e tipo são a mesma coisa.",
      "Esquecer o critério duplo do aglomerado rural (50 m entre domicílios + >1 km da cidade/vila)."
    ],
    "comoCai": "Questões diretas: 'o que é setor censitário?' e situações: 'como classificar este local?'.",
    "miniExercicio": "Decore: UF-MUN-DISTR-SUBDISTR-SETOR. E lembre: 50 m / 1 km."
  },
  "T3": {
    "tempo": "12-18 min",
    "objetivo": "Resolver situações especiais: sede, áreas não contínuas, partilha, comunidade.",
    "resumo": "Situações especiais são casos que confundem na coleta. A chave é aplicar as regras da apostila, não o senso comum.",
    "pontos": [
      "Estabelecimento em mais de um município: prevalece a SEDE; sem sede, local com maior parte das terras.",
      "Áreas não contínuas = um único estabelecimento só se TODAS as 4 condições: mesmo município; mesmos recursos técnicos; mesmos recursos humanos; única administração.",
      "Arrendamento: área arrendada explorada pelo arrendatário com meios próprios = estabelecimento separado do arrendatário.",
      "Confinamento/boitel: recenseável para o responsável se os animais são próprios. Só serviço para terceiros = não é estabelecimento do boitel.",
      "Exploração comunitária coletiva (todos trabalham juntos, sem divisão): 1 questionário.",
      "Exploração comunitária individual (cada família explora sua área): 1 questionário por família.",
      "Sucessão/partilha/litígio com atividade em andamento: recensear normalmente (registrar situação).",
      "Estabelecimento novo ou sem produção no período: deve ser recenseado."
    ],
    "pegadinhas": [
      "Confundir 'mesmo dono' com as 4 condições de áreas não contínuas.",
      "Boitel que só engorda gado de terceiros: não é do boitel.",
      "Esquecer a regra da sede quando cruza município."
    ],
    "comoCai": "A banca descreve um cenário e pede a conduta correta. Procure as 4 condições (áreas não contínuas) e a regra da sede.",
    "miniExercicio": "Checklist mental: cruzou município? -> sede. Áreas separadas? -> 4 condições. Comunidade? -> coletiva 1 / individual 1 por família."
  },
  "T4": {
    "tempo": "10-15 min",
    "objetivo": "Conhecer instrumentos de trabalho e como usar cada um.",
    "resumo": "Instrumentos são o kit do recenseador. A prova cobra finalidade de cada instrumento e conduta correta.",
    "pontos": [
      "Mapa do setor: representação gráfica do setor; verso com descrição/perímetro. Não alterar perímetro.",
      "Descritivo do setor: descreve perímetro e referências para reconhecer limites.",
      "MME (Mapa Municipal Estatístico): visão geral do município; fica fixado no posto de coleta.",
      "DMC (Dispositivo Móvel de Coleta): tablet com mapa digital, lista de endereços, questionários e manual.",
      "Lista de endereços: confirmar, incluir ou excluir conforme a realidade de campo.",
      "Questionário: instrumento de coleta das informações.",
      "Manual do recenseador: orienta conceitos e procedimentos."
    ],
    "pegadinhas": [
      "Achar que pode alterar o perímetro do setor (não pode).",
      "Confundir MME (município, fixado no posto) com mapa do setor (setor específico).",
      "Ignorar endereço que não está na lista (deve incluir)."
    ],
    "comoCai": "Perguntas de 'para que serve' e 'qual conduta correta com o DMC/lista/mapa'.",
    "miniExercicio": "Mapa = setor; MME = município; DMC = tablet; lista = atualizar em campo."
  },
  "T5": {
    "tempo": "8-12 min",
    "objetivo": "Acertar componentes do endereço e regra de sigilo.",
    "resumo": "Endereço parece simples, mas cai: componentes corretos e proibição de identificar pessoas (sigilo).",
    "pontos": [
      "Componentes: logradouro, localidade, CEP, número, modificador, complemento, ponto de referência (entre outros previstos).",
      "Ponto de referência ajuda a localizar, mas NÃO pode identificar pessoas.",
      "Sigilo estatístico: proibido identificar pessoas nos componentes do endereço (nome no complemento/referência etc.).",
      "Endereço rural sem rua/número: usar elementos disponíveis (localidade, referência, coordenadas conforme procedimento) sem identificar pessoas."
    ],
    "pegadinhas": [
      "Escrever 'casa do Sr. João' como referência (identifica pessoa = errado).",
      "Confundir logradouro com localidade."
    ],
    "comoCai": "Situação prática: 'como registrar o endereço?' -> escolha a opção sem nome de pessoa e com componentes adequados.",
    "miniExercicio": "Regra de ouro: endereço serve para localizar lugar, não pessoa."
  },
  "T6": {
    "tempo": "10-15 min",
    "objetivo": "Saber a estrutura da operação e quem faz o quê (especialmente o Recenseador).",
    "resumo": "A prova pede funções e hierarquia. Para Recenseador, o essencial é a relação com o ACS e a diferença permanente x temporária.",
    "pontos": [
      "Estrutura permanente: Sede e SES (Superintendências Estaduais) + agências.",
      "Estrutura temporária: montada para a operação (postos, coordenações, cargos temporários).",
      "Recenseador se reporta diretamente ao ACS (Agente Censitário Supervisor).",
      "ACS orienta, acompanha e recebe relatórios; repassa material/orientação ao recenseador.",
      "Posto de coleta: base operacional da equipe de campo.",
      "Cargos/instâncias: CNQ, CEQ, ACM, ACS, ACR, ACA, ACI etc. (conhecer siglas principais)."
    ],
    "pegadinhas": [
      "Trocar ACS com ACM.",
      "Achar que posto de coleta é estrutura permanente.",
      "Esquecer: Recenseador -> ACS."
    ],
    "comoCai": "Questão direta de hierarquia/sigla ou situação: 'diante de dúvida com o ACS, o que fazer?'.",
    "miniExercicio": "Decore: Recenseador reporta ao ACS. Permanente = Sede/SES. Temporária = operação/postos."
  },
  "T7": {
    "tempo": "8-12 min",
    "objetivo": "Entender PCTs e AIOs e a conduta respeitosa/correta.",
    "resumo": "Tema de alta prioridade. Cai conceito, autodeclaração e o que é AIO.",
    "pontos": [
      "PCTs = Povos e Comunidades Tradicionais.",
      "Pertencimento é por autodeclaração.",
      "AIOs = recortes territoriais específicos (Aglomerados Indígenas, de Quilombolas e Outras comunidades tradicionais), independentes dos setores censitários.",
      "Convenção 169 da OIT: consulta prévia, livre e informada (contexto de direitos).",
      "Guia-intérprete pode auxiliar comunicação/acesso culturalmente adequado; não substitui procedimentos nem altera respostas."
    ],
    "pegadinhas": [
      "Confundir AIO com setor censitário (são independentes).",
      "Achar que precisa documento judicial para pertencimento (é autodeclaração)."
    ],
    "comoCai": "Questões conceituais curtas: sigla, autodeclaração, AIO.",
    "miniExercicio": "PCT = autodeclaração. AIO = recorte específico independente."
  },
  "T8": {
    "tempo": "12-15 min",
    "objetivo": "Navegar pelo setor sem errar: escala, mapa, descritivo e GPS.",
    "resumo": "Cai escala (conta) e conduta de campo (não confiar só no GPS, não alterar perímetro).",
    "pontos": [
      "Mapa + descritivo + imagem de satélite + referências locais = navegação segura.",
      "Escala 1:50.000: 1 cm no mapa = 50.000 cm = 500 m no terreno.",
      "Legenda: explica símbolos/cores/linhas do mapa.",
      "Imagem de satélite: ajuda a ver forma, tamanho, localização e referências.",
      "Descritivo: ponto inicial, sequência do perímetro e referências.",
      "NÃO alterar perímetro do setor.",
      "NÃO confiar apenas no GPS; confirmar com mapa/descritivo/referências."
    ],
    "pegadinhas": [
      "Errar conversão da escala (1:50.000 -> 500 m, não 50 m).",
      "Achar que GPS manda mais que perímetro oficial."
    ],
    "comoCai": "Conta de escala e situação de navegação.",
    "miniExercicio": "Decore: 1:50.000 = 500 m. GPS ajuda, mas não substitui mapa e perímetro."
  },
  "T9": {
    "tempo": "10-15 min",
    "objetivo": "Entender o 12º Censo Agropecuário, Florestal e Aquícola: o que é, para que serve, o que pesquisa, histórico e objetivos.",
    "resumo": "O 12º Censo Agropecuário, Florestal e Aquícola é a operação do IBGE que levanta informações sobre os estabelecimentos agropecuários do país. Serve para retratar a realidade do campo e orientar políticas públicas, planejamento e pesquisas.",
    "pontos": [
      "O que é: levantamento censitário (contagem/pesquisa ampla) sobre estabelecimentos agropecuários, florestais e aquícolas em todo o Brasil.",
      "Para que serve: fornecer dados para políticas públicas, planejamento, tomada de decisão, estudos e conhecimento da realidade agropecuária.",
      "O que pesquisa: características dos estabelecimentos e produtores, produção agropecuária/florestal/aquícola, uso da terra, efetivo de animais, mão de obra, insumos e práticas no campo.",
      "Objetivo geral: retratar a estrutura e a produção do setor agropecuário, florestal e aquícola brasileiro.",
      "Abrangência: nacional, alcançando estabelecimentos em todos os municípios (áreas urbanas e rurais, quando houver atividade recenseável).",
      "Período de referência: de 01/01/2025 a 31/12/2025 (atividade ao longo do ano).",
      "Data de referência: 31/12/2025 (situação do estabelecimento nessa data, como estoque/efetivo).",
      "Histórico: primeiro Censo Agro foi em 1920; o IBGE foi criado em 1936; houve censos decenais até 1970 e depois, em geral, a cada 5 anos (com exceções).",
      "Marcos históricos: não houve Censo Agro em 1990; edições recentes incluem 1996, 2006, 2017 e agora 2027 (12º)."
    ],
    "pegadinhas": [
      "Confundir data de referência (31/12/2025) com período de referência (01/01/2025 a 31/12/2025).",
      "Achar que o censo acontece todo ano sem falhas: em 1990 não houve Censo Agropecuário.",
      "Confundir o 12º Censo Agro com Censo Demográfico (objetos diferentes).",
      "Esquecer que o censo agro cobre também atividades florestais e aquícolas, não só lavoura/pecuária tradicional."
    ],
    "comoCai": "A banca pergunta: o que é o censo, para que serve, período/data de referência, histórico (1920/IBGE 1936/1990 não houve) e abrangência/objetivo.",
    "miniExercicio": "Responda rápido: 1) Período de referência? 2) Data de referência? 3) Primeiro Censo Agro? 4) Em 1990 houve? Respostas: 01/01/2025 a 31/12/2025; 31/12/2025; 1920; não."
  },
  "T10": {
    "tempo": "6-10 min",
    "objetivo": "Divisão político-administrativa do Brasil: números e conceitos.",
    "resumo": "Memorizar números que caem direto.",
    "pontos": [
      "Brasil: 26 estados + DF = 27 UFs.",
      "5.569 municípios.",
      "Distritos: criados por lei municipal (conforme legislação estadual), sem autonomia política.",
      "Subdistritos: cerca de 645 (referência operacional)."
    ],
    "pegadinhas": [
      "Confundir 27 UFs com 27 estados (são 26 estados + DF).",
      "Achar que distrito tem autonomia política."
    ],
    "comoCai": "Questão direta de número/conceito.",
    "miniExercicio": "Decore: 26+DF, 5.569 municípios."
  },
  "T11": {
    "tempo": "8-12 min",
    "objetivo": "Conhecer o IBGE: missão, estrutura e rede de coleta (tema fácil de pontuar).",
    "resumo": "O IBGE é o órgão responsável por retratar o Brasil com informações estatísticas e geográficas. Para a prova, decore a missão e a rede: 27 Superintendências Estaduais (26 capitais + DF) e 566 agências em municípios, com coordenação central pela Presidência e órgãos de cúpula.",
    "pontos": [
      "Missão do IBGE: retratar o Brasil com informações necessárias ao conhecimento de sua realidade e ao exercício da cidadania.",
      "O que o IBGE produz: informações estatísticas (dados/levantamentos) e geográficas para apoiar decisões, políticas públicas e a cidadania.",
      "Rede estadual: 27 Superintendências Estaduais (SES), localizadas nas 26 capitais e no Distrito Federal.",
      "Rede municipal: 566 agências do IBGE distribuídas em municípios.",
      "Coordenação central: Presidência e órgãos de cúpula (diretorias) definem diretrizes e coordenam as ações do IBGE.",
      "Atuação integrada: sede/coordenação central + SES + agências trabalham juntas na execução das pesquisas e censos."
    ],
    "pegadinhas": [
      "Trocar a missão por 'fiscalizar', 'arrecadar impostos' ou 'controlar preços' (não é isso).",
      "Confundir 27 SES com 27 agências (são 27 SES e 566 agências).",
      "Esquecer que as SES ficam nas 26 capitais + DF (total 27)."
    ],
    "comoCai": "Questão literal: missão do IBGE, quantidade de SES/agências e estrutura (coordenação central x unidades estaduais/municipais).",
    "miniExercicio": "Complete: missão = retratar o Brasil para ________ e ________. Rede = ____ SES (26 capitais + DF) e ____ agências. Resposta: conhecimento da realidade e exercício da cidadania; 27 SES; 566 agências."
  },
  "T12": {
    "tempo": "8-10 min",
    "objetivo": "Reconhecer produtor sem área.",
    "resumo": "Cai em cenário prático.",
    "pontos": [
      "Produtor sem área: produz sem área própria delimitada do estabelecimento (ex.: mel sem área, criação em via pública, extrativismo sem área delimitada, arrendou toda a terra e saiu mas segue com produção sem área conforme casos previstos).",
      "Apicultor com colmeias em áreas de terceiros, sem área própria: produtor sem área."
    ],
    "pegadinhas": [
      "Achar que sem terra = não recenseável (pode ser produtor sem área)."
    ],
    "comoCai": "Cenário: 'onde enquadrar?'.",
    "miniExercicio": "Sem área própria, mas com produção agropecuária -> pode ser produtor sem área."
  },
  "T13": {
    "tempo": "6-10 min",
    "objetivo": "Coordenadas geográficas para não errar o básico.",
    "resumo": "Conceito simples, mas aparece.",
    "pontos": [
      "Latitude: 0 a 90°, Norte ou Sul (Equador = 0°).",
      "Longitude: 0 a 180°, Leste ou Oeste (Greenwich = 0°).",
      "GPS no DMC ajuda localização; coordenadas identificam pontos.",
      "Captura/registro conforme procedimento (especial atenção em área rural)."
    ],
    "pegadinhas": [
      "Inverter faixas (latitude 180° / longitude 90°) — errado."
    ],
    "comoCai": "Questão conceitual direta.",
    "miniExercicio": "Lat 0-90 N/S, Lon 0-180 L/O."
  },
  "T14": {
    "tempo": "5-8 min",
    "objetivo": "Conceito do Censo Agro, Florestal e Aquícola.",
    "resumo": "Serve para não errar o básico do escopo.",
    "pontos": [
      "Investiga atividades agropecuárias, florestais e aquícolas.",
      "Agropecuária = agricultura + pecuária.",
      "Florestal/silvicultura = produção/exploração florestal.",
      "Aquícola = criação de organismos aquáticos (peixes, camarões etc.)."
    ],
    "pegadinhas": [
      "Achar que é só agricultura.",
      "Confundir aquícola com pesca esportiva (pesca esportiva não)."
    ],
    "comoCai": "Questão fácil de definição.",
    "miniExercicio": "Decore o nome: Agro + Florestal + Aquícola."
  },
  "P1": {
    "tempo": "15-25 min",
    "objetivo": "Interpretação: acertar o que o texto diz (não o que você acha).",
    "resumo": "É o tema que mais vale em Português (quase metade). Em Cesgranrio, geralmente texto curto com perguntas diretas de compreensão/inferência.",
    "pontos": [
      "Leia o enunciado antes e depois o texto (saiba o que procurar).",
      "Volte ao texto para justificar a alternativa: a prova é de texto, não de opinião.",
      "Compreensão: está dito. Inferência: está sugerido/decorre logicamente.",
      "Elimine alternativas exageradas ('sempre', 'nunca', 'apenas') quando o texto não diz isso.",
      "Vocabulário em contexto: troque pela palavra testando no trecho."
    ],
    "pegadinhas": [
      "Usar conhecimento de mundo que contradiz o texto.",
      "Cair em alternativa que usa palavras do texto mas distorce o sentido."
    ],
    "comoCai": "Cesgranrio cobra: ideia central, finalidade, inferência, sentido de palavra/expressão.",
    "miniExercicio": "Treine: faça 5 questões de interpretação e justifique cada resposta com um trecho."
  },
  "P2": {
    "tempo": "8-12 min",
    "objetivo": "Significação: sinônimos, antônimos, homônimos/parônimos.",
    "resumo": "Cai pouco, mas é rápido de ganhar ponto.",
    "pontos": [
      "Sinônimo = sentido parecido no contexto.",
      "Antônimo = sentido oposto.",
      "Homônimos/parônimos: palavras parecidas na forma/som (cessão/seção/sessão; ratificar/retificar).",
      "Sempre confirme pelo contexto da frase."
    ],
    "pegadinhas": [
      "Ratificar (confirmar) x Retificar (corrigir).",
      "Escolher sinônimo 'de dicionário' que não encaixa no contexto."
    ],
    "comoCai": "Substituição de palavra/expressão mantendo sentido.",
    "miniExercicio": "Crie mini lista: ratificar=confirmar; retificar=corrigir; iminente=prestes; eminente=destacado."
  },
  "P3": {
    "tempo": "10-15 min",
    "objetivo": "Ortografia e acentuação sem decorar tudo: foco no que cai.",
    "resumo": "Cesgranrio costuma cobrar grafia correta e acento.",
    "pontos": [
      "Revise acentuação de paroxítonas terminadas em ditongo, hiatos (sa-ú-de), oxítonas/monossílabos tônicos.",
      "Guarde regras comuns: por que/por quê/porque/porquê; mal/mau; há/a.",
      "Acentos diferenciais retirados em muitos casos pelo acordo (ex.: heroico sem acento)."
    ],
    "pegadinhas": [
      "Confiar no 'ouvido' para palavras com s/ss/ç/x/ch.",
      "Esquecer hiato acentuado (saúde, baú)."
    ],
    "comoCai": "Assinale a alternativa com grafia/acentuação correta.",
    "miniExercicio": "Faça lista pessoal de erros que você comete e revise antes da prova."
  },
  "P4": {
    "tempo": "10-15 min",
    "objetivo": "Classes de palavras: identificar função na frase.",
    "resumo": "Ajuda em concordância, regência e interpretação.",
    "pontos": [
      "Substantivo: nomeia. Adjetivo: qualifica. Verbo: ação/estado. Advérbio: modifica verbo/adjetivo/advérbio.",
      "Pronome: substitui/acompanha substantivo. Preposição/conjunção: conectam termos/orações.",
      "Olhe a função no contexto, não só a palavra isolada."
    ],
    "pegadinhas": [
      "Confundir adjetivo com advérbio (rápido/rapidamente)."
    ],
    "comoCai": "Identificar classe da palavra destacada.",
    "miniExercicio": "Pergunte: essa palavra está nomeando, qualificando, ligando ou indicando circunstância?"
  },
  "P5": {
    "tempo": "10-15 min",
    "objetivo": "Verbos: tempo/modo e formas irregulares.",
    "resumo": "Cai em questões de 'assinale a alternativa correta'.",
    "pontos": [
      "Subjuntivo: dúvida/condição/hipótese (se eu mantiver, quando ele vier).",
      "Formas que caem: manter->mantiver; ver->vir; pôr->puser; fazer->fizer.",
      "Voz passiva analítica: ser + particípio (foram preenchidos)."
    ],
    "pegadinhas": [
      "Usar 'se ele manter' (errado) em vez de 'se ele mantiver'.",
      "Confundir ver/vir."
    ],
    "comoCai": "Preenchimento de lacuna com forma verbal correta.",
    "miniExercicio": "Decore o trio: quando eu vir / se ele mantiver / se eu puser."
  },
  "P6": {
    "tempo": "8-12 min",
    "objetivo": "Pronomes: emprego e referência no texto.",
    "resumo": "Importante para coesão e interpretação.",
    "pontos": [
      "Pronome retoma termo anterior (referência anafórica).",
      "Confirme pelo sentido: quem 'ele' substitui?",
      "Uso básico: o/a/os/as como pronome oblíquo (comprei-o/estudei-o)."
    ],
    "pegadinhas": [
      "Escolher referente mais próximo, mas semanticamente errado."
    ],
    "comoCai": "Perguntam a quem o pronome se refere.",
    "miniExercicio": "Sublinhe o pronome e ligue ao termo que ele substitui."
  },
  "P7": {
    "tempo": "8-12 min",
    "objetivo": "Pontuação: vírgula com regra, não por pausa.",
    "resumo": "Erros comuns: vírgula entre sujeito e verbo.",
    "pontos": [
      "Não separe sujeito e verbo com vírgula.",
      "Adjunto adverbial antecipado pode vir com vírgula (No período da manhã, ...).",
      "Vocativo usa vírgula (Recenseador, faça...).",
      "Oração explicativa entre vírgulas; restritiva sem."
    ],
    "pegadinhas": [
      "Vírgula antes de 'e' quando o sujeito é o mesmo (geralmente errado)."
    ],
    "comoCai": "Assinale a alternativa com pontuação correta.",
    "miniExercicio": "Antes de marcar, localize sujeito e verbo."
  },
  "P8": {
    "tempo": "10-15 min",
    "objetivo": "Regência: preposição certa com verbo/nome.",
    "resumo": "Tema clássico da Cesgranrio.",
    "pontos": [
      "Assistir (ver/presenciar) = assistir A algo.",
      "Chegar/ir = a (não em).",
      "Obedecer/desobedecer = a.",
      "Referir-se a; aspirar a (desejar)."
    ],
    "pegadinhas": [
      "Usar 'assistiu o filme' em norma-padrão (prefira 'assistiu ao filme')."
    ],
    "comoCai": "Completar lacuna com preposição/regência correta.",
    "miniExercicio": "Decore: assistir a, obedecer a, referir-se a."
  },
  "P9": {
    "tempo": "10-15 min",
    "objetivo": "Concordância: verbo combina com sujeito; nome combina com núcleo.",
    "resumo": "Também clássico e fácil de pontuar com treino.",
    "pontos": [
      "Verbo concorda com núcleo do sujeito (não com termo próximo).",
      "Fazer/haver impessoais: faz dois meses; houve problemas (não houveram).",
      "Concordância nominal: artigo/determinante acompanha substantivo (é proibida a entrada)."
    ],
    "pegadinhas": [
      "Fazer plural para tempo (fazem dois meses = errado).",
      "Concordar com palavra atrativa e não com sujeito."
    ],
    "comoCai": "Assinale a frase correta.",
    "miniExercicio": "Ache o sujeito primeiro, depois o verbo."
  },
  "P10": {
    "tempo": "8-12 min",
    "objetivo": "Coesão e sequência lógica.",
    "resumo": "Menos frequente, mas rápido.",
    "pontos": [
      "Conectivos indicam relação: porém (oposição), portanto (conclusão), porque (causa), embora (concessão).",
      "Parágrafo coerente: ideia principal + desenvolvimento + conclusão.",
      "Ordem lógica: cronologia/causa-efeito."
    ],
    "pegadinhas": [
      "Usar conectivo com sentido errado."
    ],
    "comoCai": "Escolher conectivo que mantém a lógica.",
    "miniExercicio": "Pergunte: a segunda frase conclui, contrasta, explica ou adiciona?"
  },
  "M1": {
    "tempo": "12-20 min",
    "objetivo": "Porcentagem sem travar.",
    "resumo": "Um dos assuntos mais cobrados em Matemática.",
    "pontos": [
      "% = por 100. 10% de 200 = 0,10x200=20.",
      "Aumento: valor x (1 + p). Desconto: valor x (1 - p).",
      "Aumentos/descontos sucessivos: multiplique fatores (não some %).",
      "Para achar 'quanto falta': total - parte."
    ],
    "pegadinhas": [
      "Somar 20% e -20% e achar que volta ao mesmo (não volta: 0,96).",
      "Confundir desconto com valor final."
    ],
    "comoCai": "Problema contextualizado (meta, desconto, aumento, percentual de tabela).",
    "miniExercicio": "Treine: 15% de 80; 20% de 250; aumento 10% e desconto 10%."
  },
  "M2": {
    "tempo": "12-20 min",
    "objetivo": "Conversão de medidas (muito cobrado).",
    "resumo": "Cai direto e também dentro de geometria.",
    "pontos": [
      "Comprimento: km-hm-dam-m-dm-cm-mm (x10 ou /10 a cada passo).",
      "1 km = 1000 m; 1 m = 100 cm; 1 cm = 10 mm.",
      "Área: 1 ha = 10.000 m²; 1 m² = 10.000 cm².",
      "Volume: 1 m³ = 1000 L.",
      "Tempo: 1 h = 60 min; 1 min = 60 s."
    ],
    "pegadinhas": [
      "Confundir m² com m (área escala diferente).",
      "Errar 1 m³ (é 1000 L, não 100)."
    ],
    "comoCai": "Conversão simples e em problema.",
    "miniExercicio": "Decore: 1,5 km=1500 m; 2,5 ha=25.000 m²; 2,4 m³=2400 L."
  },
  "M3": {
    "tempo": "12-20 min",
    "objetivo": "Ler tabela/gráfico e extrair o que foi pedido.",
    "resumo": "Cesgranrio adora dado em tabela.",
    "pontos": [
      "Leia título, colunas, unidades (mil, %, R$).",
      "Faça a conta pedida: diferença, soma, média, porcentagem.",
      "Não invente dado que não está na tabela."
    ],
    "pegadinhas": [
      "Olhar a linha errada ou esquecer unidade.",
      "Calcular percentual sobre base errada."
    ],
    "comoCai": "Tabela simples com pergunta de total/diferença/percentual/média.",
    "miniExercicio": "Antes de calcular, circule mentalmente: qual coluna e qual linha?"
  },
  "M4": {
    "tempo": "10-15 min",
    "objetivo": "Operações básicas com atenção à ordem.",
    "resumo": "Erros aqui são por pressa.",
    "pontos": [
      "Ordem: parênteses, multiplicação/divisão, soma/subtração.",
      "Sinais: cuidado com negativos.",
      "Leia o problema e monte a conta."
    ],
    "pegadinhas": [
      "Fazer 48÷6+2×5 como (48÷8)×5. Errado.",
      "Errar conta simples por ansiedade."
    ],
    "comoCai": "Conta direta e problema de situação.",
    "miniExercicio": "Refaça a conta de trás pra frente quando possível."
  },
  "M5": {
    "tempo": "12-18 min",
    "objetivo": "Frações/racionais sem medo.",
    "resumo": "Cai em soma, comparação e fração de quantidade.",
    "pontos": [
      "Somar/subtrair: use denominador comum (MMC).",
      "Multiplicar: numerador x numerador, denominador x denominador.",
      "Dividir: multiplica pelo inverso.",
      "Fração de quantidade: (a/b) de N = N/b*a.",
      "1/2=50%, 1/4=25%, 3/4=75%."
    ],
    "pegadinhas": [
      "Somar denominadores (2/5+1/4 não é 3/9)."
    ],
    "comoCai": "Conta com fração e problema contextualizado.",
    "miniExercicio": "Treine: 2/5+1/4; 3/4 de 2400."
  },
  "M6": {
    "tempo": "10-15 min",
    "objetivo": "Equação do 1º grau: montar e resolver.",
    "resumo": "Sempre aparece.",
    "pontos": [
      "Isole o x: passe termos para o outro lado trocando sinal/operação.",
      "3x+12=39 => 3x=27 => x=9.",
      "Monte a equação a partir do texto: 'um número + seu dobro = 63' => x+2x=63."
    ],
    "pegadinhas": [
      "Errar sinal ao passar termo.",
      "Montar equação errada do enunciado."
    ],
    "comoCai": "Equação pronta ou problema para montar.",
    "miniExercicio": "Confira substituindo x no enunciado."
  },
  "M7": {
    "tempo": "12-20 min",
    "objetivo": "Áreas, perímetros e volumes.",
    "resumo": "Cai com conversão de unidades.",
    "pontos": [
      "Perímetro = soma dos lados.",
      "Retângulo: área = base x altura.",
      "Quadrado: área = lado²; perímetro = 4 x lado.",
      "Triângulo: área = (base x altura)/2.",
      "Paralelepípedo: volume = comp x larg x alt.",
      "Confira unidades (m, m², m³)."
    ],
    "pegadinhas": [
      "Confundir perímetro (contorno) com área (superfície).",
      "Esquecer dividir por 2 no triângulo."
    ],
    "comoCai": "Conta direta com figura descrita.",
    "miniExercicio": "Desenhe rápido o retângulo/caixa no rascunho."
  },
  "M8": {
    "tempo": "10-15 min",
    "objetivo": "Razão, proporção e divisão proporcional.",
    "resumo": "Base para regra de três.",
    "pontos": [
      "Razão: comparação por divisão (a:b).",
      "Proporção: igualdade de razões (a/b=c/d).",
      "Divisão proporcional: some partes e distribua.",
      "Ex.: 2:1 em 900 => 3 partes; 1 parte=300; Ana=600."
    ],
    "pegadinhas": [
      "Dividir direto sem somar as partes."
    ],
    "comoCai": "Problema de mistura/partilha/mapa.",
    "miniExercicio": "Sempre some as partes: 2+1=3."
  },
  "M9": {
    "tempo": "10-15 min",
    "objetivo": "Regra de três simples.",
    "resumo": "Cai muito.",
    "pontos": [
      "Identifique grandezas e se são diretas ou inversas.",
      "Direta: aumenta/aumenta. Inversa: aumenta/diminui.",
      "Monte proporção e resolva.",
      "Ex.: 4 recenseadores -> 80; 7 -> x => x=140."
    ],
    "pegadinhas": [
      "Tratar grandeza inversa como direta (velocidade x tempo é inversa)."
    ],
    "comoCai": "Problema de trabalho, tempo, produção.",
    "miniExercicio": "Escreva as setas: mesmo sentido = direta; sentido oposto = inversa."
  },
  "M10": {
    "tempo": "10-15 min",
    "objetivo": "MMC/MDC e múltiplos/divisores.",
    "resumo": "Cai em problemas de periodicidade.",
    "pontos": [
      "MMC: menor múltiplo comum (coincidência de ciclos).",
      "MDC: maior divisor comum (dividir em partes iguais máximas).",
      "MMC(12,18)=36. MDC(12,18)=6."
    ],
    "pegadinhas": [
      "Confundir MMC com MDC no problema."
    ],
    "comoCai": "'Quando voltam a acontecer juntos?' -> MMC. 'Maior tamanho igual sem sobra' -> MDC.",
    "miniExercicio": "Decore: junto de novo = MMC; dividir igual = MDC."
  },
  "M11": {
    "tempo": "10-15 min",
    "objetivo": "Média aritmética e leitura de mapas/croquis.",
    "resumo": "Fecha o edital.",
    "pontos": [
      "Média = soma / quantidade.",
      "Se a média muda ao adicionar número, use soma total.",
      "Mapas/croquis: leia título, legenda, direção, escala quando houver."
    ],
    "pegadinhas": [
      "Dividir pela quantidade errada."
    ],
    "comoCai": "Média de notas/valores e interpretação simples de representação gráfica.",
    "miniExercicio": "Faça: soma primeiro, divide depois."
  }
};
