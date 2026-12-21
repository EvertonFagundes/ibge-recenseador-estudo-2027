const QUESTION_BANK = [
  {
    "id": "T4E1",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Fácil",
    "stem": "O DMC (Dispositivo Móvel de Coleta) utilizado pelo recenseador é:",
    "options": {
      "A": "um GPS automotivo sem acesso a questionários",
      "B": "um tablet com mapas, lista de endereços, questionários e manual",
      "C": "um aparelho exclusivo para tirar fotos do setor",
      "D": "um telefone celular pessoal do recenseador",
      "E": "um computador de mesa instalado no posto de coleta"
    },
    "answer": "B",
    "explanation": "O DMC é o tablet de coleta com mapa digital, lista de endereços, questionários eletrônicos e manual.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T4E2",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Fácil",
    "stem": "A lista de endereços no DMC serve para:",
    "options": {
      "A": "cobrar taxas dos produtores",
      "B": "apoiar a identificação dos locais a serem recenseados, permitindo confirmar, incluir ou excluir endereços",
      "C": "substituir o questionário",
      "D": "registrar apenas endereços urbanos",
      "E": "definir o salário do recenseador"
    },
    "answer": "B",
    "explanation": "A lista de endereços orienta o trabalho e deve ser atualizada (confirmar/incluir/excluir).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T4M1",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Média",
    "stem": "Sobre o mapa do setor censitário, assinale a alternativa correta.",
    "options": {
      "A": "É apenas ilustrativo e não deve ser usado para navegação",
      "B": "Mostra a representação gráfica do setor e, no verso, contém a descrição do perímetro",
      "C": "Deve ser alterado pelo recenseador quando houver erro no perímetro",
      "D": "Substitui completamente o descritivo do setor",
      "E": "É utilizado apenas pelo supervisor, não pelo recenseador"
    },
    "answer": "B",
    "explanation": "O mapa traz a representação gráfica; o verso traz o descritivo. O recenseador não altera o perímetro.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T4M2",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Média",
    "stem": "O MME (Mapa Municipal Estatístico) tem como finalidade principal:",
    "options": {
      "A": "substituir o mapa do setor no trabalho diário",
      "B": "fornecer visão geral do município e ser fixado no posto de coleta",
      "C": "registrar as coordenadas GPS de cada estabelecimento",
      "D": "ser preenchido pelo informante durante a entrevista",
      "E": "indicar apenas as áreas urbanas do município"
    },
    "answer": "B",
    "explanation": "O MME dá visão geral do município e fica fixado no posto de coleta.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T4D1",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Difícil",
    "stem": "Ao chegar a um endereço que não consta na lista prévia do DMC, mas onde existe estabelecimento agropecuário, o recenseador deve:",
    "options": {
      "A": "ignorar o endereço, pois não está na lista",
      "B": "incluir o endereço/estabelecimento no DMC e realizar a coleta",
      "C": "aguardar autorização do coordenador para retornar outro dia",
      "D": "registrar apenas em papel, sem lançar no DMC",
      "E": "excluir um endereço da lista para substituir"
    },
    "answer": "B",
    "explanation": "A lista deve ser atualizada em campo: confirmar, incluir ou excluir conforme a realidade.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T4D2",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Difícil",
    "stem": "Durante a coleta, o DMC apresenta falha e o recenseador não consegue sincronizar. A atitude mais adequada é:",
    "options": {
      "A": "desistir da coleta do dia",
      "B": "seguir os procedimentos de contingência/orientação do supervisor, preservando os dados",
      "C": "apagar os registros anteriores",
      "D": "alterar o questionário em papel comum sem controle",
      "E": "inventar os dados para cumprir prazo"
    },
    "answer": "B",
    "explanation": "Em falhas operacionais, segue-se procedimento de contingência e orientação do ACS/coordenação.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T5E1",
    "area": "Tecnicos",
    "topicId": "T5",
    "difficulty": "Fácil",
    "stem": "É componente do endereço utilizado no Censo Agropecuário:",
    "options": {
      "A": "nome do produtor",
      "B": "CPF do informante",
      "C": "logradouro, número, complemento e ponto de referência",
      "D": "valor da produção anual",
      "E": "número da matrícula do imóvel"
    },
    "answer": "C",
    "explanation": "Componentes incluem logradouro, localidade, CEP, número, modificador, complemento e ponto de referência.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T5M1",
    "area": "Tecnicos",
    "topicId": "T5",
    "difficulty": "Média",
    "stem": "Sobre o sigilo estatístico no registro do endereço, é correto afirmar que:",
    "options": {
      "A": "o nome do morador deve constar no campo complemento para facilitar a localização",
      "B": "é proibido identificar pessoas nos componentes do endereço",
      "C": "o CPF pode ser usado como identificador do estabelecimento",
      "D": "o ponto de referência deve conter o nome completo do vizinho",
      "E": "o sigilo se aplica apenas aos dados econômicos, não ao endereço"
    },
    "answer": "B",
    "explanation": "É proibido identificar pessoas nos componentes do endereço.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T5M2",
    "area": "Tecnicos",
    "topicId": "T5",
    "difficulty": "Média",
    "stem": "O ponto de referência no endereço tem a função de:",
    "options": {
      "A": "substituir o logradouro",
      "B": "ajudar a localizar o endereço, sem identificar pessoas",
      "C": "informar o nome do proprietário",
      "D": "indicar o valor do imóvel",
      "E": "definir o CEP"
    },
    "answer": "B",
    "explanation": "Auxilia a localização, sem identificar pessoas.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T5D1",
    "area": "Tecnicos",
    "topicId": "T5",
    "difficulty": "Difícil",
    "stem": "O recenseador precisa registrar um estabelecimento em área rural sem nome de rua e sem número. A melhor conduta é:",
    "options": {
      "A": "deixar o endereço em branco",
      "B": "usar localidade, ponto de referência e demais elementos disponíveis, sem identificar pessoas",
      "C": "inventar um número sequencial",
      "D": "registrar o nome do produtor como logradouro",
      "E": "usar apenas as coordenadas e dispensar o endereço"
    },
    "answer": "B",
    "explanation": "Usar elementos disponíveis (localidade, referência etc.), sem identificar pessoas.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T5D2",
    "area": "Tecnicos",
    "topicId": "T5",
    "difficulty": "Difícil",
    "stem": "O recenseador anotou no complemento do endereço: \"casa do Sr. João, perto da venda do Pedro\". Essa prática está:",
    "options": {
      "A": "correta, pois facilita localizar",
      "B": "incorreta, pois identifica pessoas, violando o sigilo",
      "C": "correta, desde que o produtor autorize",
      "D": "incorreta apenas se o nome estiver completo",
      "E": "obrigatória em área rural"
    },
    "answer": "B",
    "explanation": "Não se deve identificar pessoas nos componentes do endereço.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T6E1",
    "area": "Tecnicos",
    "topicId": "T6",
    "difficulty": "Fácil",
    "stem": "Na estrutura organizacional do Censo Agro, o Recenseador se reporta diretamente ao:",
    "options": {
      "A": "Presidente do IBGE",
      "B": "Agente Censitário Supervisor (ACS)",
      "C": "Agente Censitário Municipal (ACM)",
      "D": "Coordenador Nacional da Qualidade (CNQ)",
      "E": "Informante"
    },
    "answer": "B",
    "explanation": "O Recenseador é supervisionado pelo ACS.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T6E2",
    "area": "Tecnicos",
    "topicId": "T6",
    "difficulty": "Fácil",
    "stem": "O posto de coleta é o local onde:",
    "options": {
      "A": "o produtor entrega a produção",
      "B": "a equipe censitária se apoia para organização e execução do trabalho",
      "C": "apenas o coordenador estadual trabalha",
      "D": "são armazenados produtos agropecuários",
      "E": "o IBGE vende mapas"
    },
    "answer": "B",
    "explanation": "Posto de coleta é base operacional da equipe de campo.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T6M1",
    "area": "Tecnicos",
    "topicId": "T6",
    "difficulty": "Média",
    "stem": "Assinale a alternativa que distingue corretamente estrutura permanente e temporária do IBGE na operação censitária.",
    "options": {
      "A": "Permanente: postos de coleta; Temporária: Sede e SES",
      "B": "Permanente: Sede e Superintendências Estaduais (SES); Temporária: coordenações/postos criados para a operação",
      "C": "Permanente: apenas a Sede; Temporária: SES e postos",
      "D": "Ambas são temporárias durante o Censo",
      "E": "Permanente: ACS e Recenseador; Temporária: Presidente e diretores"
    },
    "answer": "B",
    "explanation": "Permanente: Sede e SES/agências. Temporária: estrutura montada para a operação.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T6M2",
    "area": "Tecnicos",
    "topicId": "T6",
    "difficulty": "Média",
    "stem": "Os postos de coleta são parte da estrutura:",
    "options": {
      "A": "permanente do IBGE",
      "B": "temporária da operação censitária",
      "C": "da administração municipal",
      "D": "do Ministério da Agricultura",
      "E": "das SES, sem relação com o Censo"
    },
    "answer": "B",
    "explanation": "Postos de coleta fazem parte da estrutura temporária.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T6D1",
    "area": "Tecnicos",
    "topicId": "T6",
    "difficulty": "Difícil",
    "stem": "O Recenseador recebe do ACS uma instrução que conflita com o procedimento descrito no manual. Diante disso, a conduta adequada é:",
    "options": {
      "A": "seguir a instrução do ACS, pois ele é o superior imediato",
      "B": "ignorar o ACS e fazer por conta própria",
      "C": "esclarecer a dúvida com o ACS com base no manual/procedimento, buscando a orientação correta",
      "D": "registrar os dados como achar melhor",
      "E": "suspender a coleta definitivamente"
    },
    "answer": "C",
    "explanation": "Deve seguir procedimentos oficiais e esclarecer dúvidas com o ACS com base no manual.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T7E1",
    "area": "Tecnicos",
    "topicId": "T7",
    "difficulty": "Fácil",
    "stem": "A Convenção 169 da OIT, mencionada no contexto de PCTs, trata de:",
    "options": {
      "A": "tributação rural",
      "B": "consulta prévia a povos indígenas e tribais",
      "C": "preços mínimos agrícolas",
      "D": "controle de pragas",
      "E": "horário de trabalho do recenseador"
    },
    "answer": "B",
    "explanation": "Convenção 169 da OIT trata da consulta prévia, livre e informada.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T7M1",
    "area": "Tecnicos",
    "topicId": "T7",
    "difficulty": "Média",
    "stem": "No contexto do Censo Agro, PCTs refere-se a:",
    "options": {
      "A": "Postos de Coleta Territoriais",
      "B": "Povos e Comunidades Tradicionais",
      "C": "Programas de Cadastro de Terras",
      "D": "Planos Censitários de Trabalho",
      "E": "Produtores com Título de Terra"
    },
    "answer": "B",
    "explanation": "PCTs = Povos e Comunidades Tradicionais.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T7M2",
    "area": "Tecnicos",
    "topicId": "T7",
    "difficulty": "Média",
    "stem": "A identificação do pertencimento a Povos e Comunidades Tradicionais, para fins censitários, baseia-se em:",
    "options": {
      "A": "laudo da FUNAI exclusivamente",
      "B": "autodeclaração",
      "C": "decisão judicial",
      "D": "registro em cartório",
      "E": "indicação do prefeito"
    },
    "answer": "B",
    "explanation": "O pertencimento é autodeclaratório.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T7D1",
    "area": "Tecnicos",
    "topicId": "T7",
    "difficulty": "Difícil",
    "stem": "Os AIOs (Aglomerados Indígenas, de Quilombolas e Outras comunidades tradicionais) são:",
    "options": {
      "A": "idênticos aos setores censitários urbanos",
      "B": "recortes territoriais específicos, independentes dos setores censitários",
      "C": "criados apenas por lei municipal",
      "D": "utilizados somente no Censo Demográfico, não no Agro",
      "E": "subdivisões obrigatórias de todo município"
    },
    "answer": "B",
    "explanation": "AIOs são recortes territoriais específicos e independentes dos setores censitários.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T8E1",
    "area": "Tecnicos",
    "topicId": "T8",
    "difficulty": "Fácil",
    "stem": "Em um mapa com escala 1:50.000, 1 centímetro no mapa corresponde a quantos metros no terreno?",
    "options": {
      "A": "50 m",
      "B": "500 m",
      "C": "5.000 m",
      "D": "5 m",
      "E": "50.000 m"
    },
    "answer": "B",
    "explanation": "1:50.000 significa 1 cm = 50.000 cm = 500 m.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T8M1",
    "area": "Tecnicos",
    "topicId": "T8",
    "difficulty": "Média",
    "stem": "Durante o deslocamento em campo, o recenseador percebe que o GPS indica um caminho que contradiz o mapa do setor e a descrição do perímetro. O procedimento correto é:",
    "options": {
      "A": "confiar apenas no GPS, que é mais preciso",
      "B": "alterar o perímetro do setor no DMC",
      "C": "não confiar apenas no GPS; utilizar mapa, descritivo e referências locais, seguindo o perímetro oficial",
      "D": "desconsiderar o setor e passar para o próximo",
      "E": "usar somente imagem de satélite e ignorar o descritivo"
    },
    "answer": "C",
    "explanation": "Não confiar só no GPS nem alterar o perímetro. Usar mapa, descritivo e referências.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T8M2",
    "area": "Tecnicos",
    "topicId": "T8",
    "difficulty": "Média",
    "stem": "A legenda de um mapa censitário serve para:",
    "options": {
      "A": "decorar o mapa sem função prática",
      "B": "explicar os símbolos e convenções usados na representação",
      "C": "alterar os limites do setor",
      "D": "indicar o nome do recenseador",
      "E": "substituir a escala"
    },
    "answer": "B",
    "explanation": "Legenda explica símbolos/cores/linhas usados no mapa.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T8D1",
    "area": "Tecnicos",
    "topicId": "T8",
    "difficulty": "Difícil",
    "stem": "O descritivo do setor censitário é um instrumento que:",
    "options": {
      "A": "substitui o mapa e dispensa sua utilização",
      "B": "descreve o perímetro e pontos de referência, auxiliando a identificação dos limites do setor",
      "C": "é preenchido pelo produtor rural",
      "D": "serve apenas para setores urbanos",
      "E": "contém os microdados dos estabelecimentos"
    },
    "answer": "B",
    "explanation": "O descritivo detalha perímetro/limites e referências, complementando o mapa.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T8D2",
    "area": "Tecnicos",
    "topicId": "T8",
    "difficulty": "Difícil",
    "stem": "No descritivo do setor, a identificação do ponto inicial e da sequência do perímetro serve para:",
    "options": {
      "A": "cobrar taxa do informante",
      "B": "orientar o reconhecimento dos limites do setor em campo",
      "C": "definir a renda do município",
      "D": "substituir a entrevista",
      "E": "dispensar o mapa"
    },
    "answer": "B",
    "explanation": "Ponto inicial e perímetro orientam o recenseador a reconhecer os limites do setor.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T9E1",
    "area": "Tecnicos",
    "topicId": "T9",
    "difficulty": "Fácil",
    "stem": "O 12º Censo Agropecuário, Florestal e Aquícola tem como data de referência:",
    "options": {
      "A": "31/12/2024",
      "B": "01/01/2025",
      "C": "31/12/2025",
      "D": "31/07/2026",
      "E": "01/01/2027"
    },
    "answer": "C",
    "explanation": "Data de referência: 31/12/2025.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T9M1",
    "area": "Tecnicos",
    "topicId": "T9",
    "difficulty": "Média",
    "stem": "O período de referência do 12º Censo Agropecuário (para dados de produção, por exemplo) é:",
    "options": {
      "A": "01/01/2024 a 31/12/2024",
      "B": "01/01/2025 a 31/12/2025",
      "C": "01/07/2025 a 31/07/2026",
      "D": "01/01/2026 a 31/12/2026",
      "E": "31/12/2025 apenas"
    },
    "answer": "B",
    "explanation": "Período de referência: 01/01/2025 a 31/12/2025.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T9M2",
    "area": "Tecnicos",
    "topicId": "T9",
    "difficulty": "Média",
    "stem": "O Censo Agropecuário investiga estabelecimentos em todo o território nacional. Isso significa que sua abrangência é:",
    "options": {
      "A": "apenas em capitais",
      "B": "apenas em áreas rurais de alguns estados",
      "C": "municipal, alcançando todos os municípios",
      "D": "restrita à Região Sudeste",
      "E": "somente onde há produção de grãos"
    },
    "answer": "C",
    "explanation": "Abrangência nacional, alcançando todos os municípios.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T9D1",
    "area": "Tecnicos",
    "topicId": "T9",
    "difficulty": "Difícil",
    "stem": "Sobre o histórico dos Censos Agropecuários no Brasil, é correto afirmar que:",
    "options": {
      "A": "o primeiro ocorreu em 1940 e sempre foi decenal sem interrupções",
      "B": "o primeiro foi em 1920; houve edições decenais até 1970, depois intervalos menores, com exceções como a não realização em 1990",
      "C": "o IBGE realizou o primeiro censo agro em 1920, antes mesmo de sua criação",
      "D": "os censos agro ocorreram apenas em 2006 e 2017",
      "E": "não houve censo agropecuário entre 1970 e 2006"
    },
    "answer": "B",
    "explanation": "Primeiro em 1920. Decenais até 1970; depois 5 em 5 (com exceções). IBGE foi criado em 1936.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T10E1",
    "area": "Tecnicos",
    "topicId": "T10",
    "difficulty": "Fácil",
    "stem": "O Brasil possui quantos municípios, segundo a referência usada na operação censitária?",
    "options": {
      "A": "5.570",
      "B": "5.568",
      "C": "5.569",
      "D": "6.000",
      "E": "5.465"
    },
    "answer": "C",
    "explanation": "São 5.569 municípios.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T10M1",
    "area": "Tecnicos",
    "topicId": "T10",
    "difficulty": "Média",
    "stem": "A divisão político-administrativa do Brasil compreende:",
    "options": {
      "A": "26 estados e 1 Distrito Federal",
      "B": "27 estados, incluindo o Distrito Federal",
      "C": "25 estados e 2 territórios federais",
      "D": "26 estados, sem Distrito Federal",
      "E": "24 estados e 3 territórios"
    },
    "answer": "A",
    "explanation": "26 estados + DF (27 UFs).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T10D1",
    "area": "Tecnicos",
    "topicId": "T10",
    "difficulty": "Difícil",
    "stem": "Os distritos, na divisão político-administrativa brasileira, são criados por:",
    "options": {
      "A": "lei federal",
      "B": "lei municipal, conforme legislação estadual",
      "C": "decreto do IBGE",
      "D": "portaria do recenseador",
      "E": "resolução do CNQ"
    },
    "answer": "B",
    "explanation": "Distritos são criados por lei municipal, sem autonomia política.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T11E1",
    "area": "Tecnicos",
    "topicId": "T11",
    "difficulty": "Fácil",
    "stem": "A rede do IBGE conta com Superintendências Estaduais (SES) e agências. Os números de referência são:",
    "options": {
      "A": "26 SES e 500 agências",
      "B": "27 SES (26 capitais + DF) e 566 agências",
      "C": "27 SES e 645 agências",
      "D": "1 SES por região e 5.569 agências",
      "E": "10 SES e 566 agências"
    },
    "answer": "B",
    "explanation": "27 SES (26 capitais + DF) e 566 agências.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T11M1",
    "area": "Tecnicos",
    "topicId": "T11",
    "difficulty": "Média",
    "stem": "A missão institucional do IBGE está relacionada a:",
    "options": {
      "A": "fiscalizar a produção agropecuária brasileira",
      "B": "retratar o Brasil com informações necessárias ao conhecimento de sua realidade e ao exercício da cidadania",
      "C": "executar políticas agrícolas do governo federal",
      "D": "realizar apenas a contagem populacional",
      "E": "controlar preços de produtos agropecuários"
    },
    "answer": "B",
    "explanation": "Missão: retratar o Brasil com informações necessárias ao conhecimento da realidade e ao exercício da cidadania.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T11D1",
    "area": "Tecnicos",
    "topicId": "T11",
    "difficulty": "Difícil",
    "stem": "A frase que melhor expressa a missão do IBGE é retratar o Brasil com informações necessárias ao conhecimento da sua realidade e ao:",
    "options": {
      "A": "controle tributário federal",
      "B": "exercício da cidadania",
      "C": "aumento da produção agrícola",
      "D": "planejamento militar",
      "E": "cadastro de imóveis rurais"
    },
    "answer": "B",
    "explanation": "... e ao exercício da cidadania.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T12M1",
    "area": "Tecnicos",
    "topicId": "T12",
    "difficulty": "Média",
    "stem": "É considerado produtor sem área, para fins do Censo Agro:",
    "options": {
      "A": "proprietário de fazenda que reside na cidade",
      "B": "pessoa que cria animais em via pública ou produz mel sem área própria de estabelecimento",
      "C": "agricultor familiar com menos de 1 hectare",
      "D": "arrendatário de terras",
      "E": "produtor que deixou a terra em pousio"
    },
    "answer": "B",
    "explanation": "Produtor sem área inclui casos como mel sem área própria, animais em via pública, extrativismo sem área delimitada etc.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T12D1",
    "area": "Tecnicos",
    "topicId": "T12",
    "difficulty": "Difícil",
    "stem": "Um apicultor mantém colmeias em áreas de terceiros, sem deter área própria para a exploração, deslocando as colmeias conforme a floração. No Censo Agro, ele deve ser tratado como:",
    "options": {
      "A": "não recenseável, por não ter terra",
      "B": "produtor sem área",
      "C": "empregado do proprietário da terra",
      "D": "estabelecimento misto",
      "E": "situação especial de arrendamento"
    },
    "answer": "B",
    "explanation": "Apicultor sem área própria é produtor sem área.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T13E1",
    "area": "Tecnicos",
    "topicId": "T13",
    "difficulty": "Fácil",
    "stem": "As coordenadas geográficas são usadas para:",
    "options": {
      "A": "calcular o salário do produtor",
      "B": "localizar pontos na superfície terrestre",
      "C": "definir o tipo de solo",
      "D": "medir a produção em toneladas",
      "E": "classificar o questionário"
    },
    "answer": "B",
    "explanation": "Latitude e longitude localizam pontos na superfície terrestre.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T13M1",
    "area": "Tecnicos",
    "topicId": "T13",
    "difficulty": "Média",
    "stem": "Sobre coordenadas geográficas, é correto afirmar que:",
    "options": {
      "A": "latitude varia de 0 a 180° e longitude de 0 a 90°",
      "B": "latitude varia de 0 a 90° (N/S) e longitude de 0 a 180° (L/O)",
      "C": "ambas variam de 0 a 360°",
      "D": "latitude indica posição leste-oeste",
      "E": "longitude indica posição norte-sul"
    },
    "answer": "B",
    "explanation": "Latitude: 0-90° N/S. Longitude: 0-180° L/O.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T14E1",
    "area": "Tecnicos",
    "topicId": "T14",
    "difficulty": "Fácil",
    "stem": "O Censo Agropecuário, Florestal e Aquícola investiga, entre outras, atividades relacionadas a:",
    "options": {
      "A": "apenas lavouras temporárias",
      "B": "agropecuária, silvicultura/exploração florestal e aquicultura",
      "C": "somente pecuária bovina",
      "D": "apenas agricultura familiar urbana",
      "E": "indústria de transformação de alimentos"
    },
    "answer": "B",
    "explanation": "O nome indica o escopo: agropecuário, florestal e aquícola.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T14M1",
    "area": "Tecnicos",
    "topicId": "T14",
    "difficulty": "Média",
    "stem": "A finalidade do Censo Agropecuário é principalmente:",
    "options": {
      "A": "cobrar impostos dos produtores rurais",
      "B": "produzir informações estatísticas sobre a estrutura e produção agropecuária, florestal e aquícola",
      "C": "substituir o cadastro ambiental rural",
      "D": "controlar preços de alimentos",
      "E": "fiscalizar o trabalho rural"
    },
    "answer": "B",
    "explanation": "Censo produz informações estatísticas para conhecimento da realidade e políticas públicas.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1E1",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Fácil",
    "stem": "Leia: \"O recenseador deve visitar todos os estabelecimentos do seu setor, mesmo os de difícil acesso, garantindo a cobertura completa da coleta.\" A ideia central do trecho é:",
    "options": {
      "A": "a coleta pode excluir áreas difíceis",
      "B": "a cobertura completa depende de visitar todos os estabelecimentos do setor",
      "C": "o recenseador deve priorizar apenas áreas urbanas",
      "D": "a visita é opcional quando o acesso é difícil",
      "E": "o setor deve ser reduzido em caso de dificuldade"
    },
    "answer": "B",
    "explanation": "O texto enfatiza cobertura completa e visita a todos os estabelecimentos.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1E2",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Fácil",
    "stem": "Leia: \"A informação estatística de qualidade é essencial para o planejamento de políticas públicas.\" O trecho afirma que:",
    "options": {
      "A": "políticas públicas dispensam dados",
      "B": "dados estatísticos de qualidade ajudam no planejamento",
      "C": "o planejamento deve ser feito sem informação",
      "D": "a estatística só interessa a pesquisadores",
      "E": "a qualidade dos dados atrapalha o planejamento"
    },
    "answer": "B",
    "explanation": "Afirma a importância dos dados para planejar políticas públicas.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1M1",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Média",
    "stem": "No trecho \"Embora o acesso fosse difícil, a equipe concluiu a coleta no prazo\", a palavra \"Embora\" expressa ideia de:",
    "options": {
      "A": "causa",
      "B": "concessão",
      "C": "consequência",
      "D": "comparação",
      "E": "adição"
    },
    "answer": "B",
    "explanation": "Embora introduz concessão (contraste).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1M2",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Média",
    "stem": "Em \"Os dados do Censo são fundamentais para planejar políticas públicas\", a finalidade do texto é:",
    "options": {
      "A": "narrar um fato passado",
      "B": "defender a importância dos dados do Censo",
      "C": "descrever uma paisagem rural",
      "D": "ensinar a calcular porcentagem",
      "E": "criticar o trabalho do recenseador"
    },
    "answer": "B",
    "explanation": "Defende a importância dos dados.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1M3",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Média",
    "stem": "Assinale a alternativa em que a palavra \"como\" tem valor comparativo: ",
    "options": {
      "A": "Como chovia, a visita foi adiada.",
      "B": "O recenseador agiu como orienta o manual.",
      "C": "Ele é tão dedicado como o supervisor.",
      "D": "Como você chegou cedo!",
      "E": "Expliquei como fazer a coleta."
    },
    "answer": "C",
    "explanation": "Em (C) há comparação (tão... como).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1D1",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Difícil",
    "stem": "Assinale a alternativa em que a reescrita preserva o sentido de: \"Caso o informante não esteja no local, o recenseador deverá retornar em outro momento.\"",
    "options": {
      "A": "O recenseador deverá retornar em outro momento, ainda que o informante esteja no local.",
      "B": "Se o informante não estiver no local, o recenseador deverá retornar em outro momento.",
      "C": "O recenseador não deverá retornar quando o informante estiver ausente.",
      "D": "O informante não estava no local porque o recenseador retornou depois.",
      "E": "O recenseador retornará apenas quando o informante estiver no local."
    },
    "answer": "B",
    "explanation": "Mantém a relação condicional caso/se.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1D2",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Difícil",
    "stem": "Assinale a inferência adequada ao trecho: \"Apesar do treinamento, alguns recenseadores ainda tinham dúvidas; por isso, o supervisor reforçou as orientações.\"",
    "options": {
      "A": "O treinamento eliminou todas as dúvidas.",
      "B": "O supervisor ignorou as dúvidas da equipe.",
      "C": "A persistência de dúvidas motivou uma ação adicional de orientação.",
      "D": "Os recenseadores se recusaram a participar do treinamento.",
      "E": "Não houve treinamento antes da coleta."
    },
    "answer": "C",
    "explanation": "\"Por isso\" indica consequência das dúvidas persistentes.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P2E1",
    "area": "Portugues",
    "topicId": "P2",
    "difficulty": "Fácil",
    "stem": "Assinale a alternativa em que a palavra destacada tem sentido equivalente ao de \"preciso\" em: \"É preciso conferir os dados.\"",
    "options": {
      "A": "exato",
      "B": "necessário",
      "C": "claro",
      "D": "rápido",
      "E": "próximo"
    },
    "answer": "B",
    "explanation": "Preciso = necessário no contexto.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P2M1",
    "area": "Portugues",
    "topicId": "P2",
    "difficulty": "Média",
    "stem": "No trecho \"O supervisor ratificou as informações\", o verbo \"ratificou\" significa:",
    "options": {
      "A": "corrigiu",
      "B": "negou",
      "C": "confirmou",
      "D": "alterou",
      "E": "omiteu"
    },
    "answer": "C",
    "explanation": "Ratificar = confirmar; retificar = corrigir.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P2D1",
    "area": "Portugues",
    "topicId": "P2",
    "difficulty": "Difícil",
    "stem": "Em \"A coleta foi interrompida em virtude da chuva\", a expressão \"em virtude da\" pode ser substituída, sem alteração de sentido, por:",
    "options": {
      "A": "apesar da",
      "B": "por causa da",
      "C": "além da",
      "D": "acerca da",
      "E": "à frente da"
    },
    "answer": "B",
    "explanation": "Em virtude de = por causa de (causa).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P3E1",
    "area": "Portugues",
    "topicId": "P3",
    "difficulty": "Fácil",
    "stem": "Assinale a alternativa em que todas as palavras estão grafadas corretamente.",
    "options": {
      "A": "excessão, pesquisa, análise",
      "B": "exceção, pesquisa, análise",
      "C": "exceção, pesquiza, análise",
      "D": "excessão, pesquiza, analize",
      "E": "exceção, pesquisa, analize"
    },
    "answer": "B",
    "explanation": "Grafia correta: exceção, pesquisa, análise.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P3M1",
    "area": "Portugues",
    "topicId": "P3",
    "difficulty": "Média",
    "stem": "Assinale a opção em que o acento gráfico está corretamente empregado.",
    "options": {
      "A": "Saúde, território, econômia",
      "B": "Saude, território, economia",
      "C": "Saúde, território, economia",
      "D": "Saúde, territorío, economia",
      "E": "Saúde, território, economiá"
    },
    "answer": "C",
    "explanation": "Saúde (hiato), território (paroxítona terminada em ditongo).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P3D1",
    "area": "Portugues",
    "topicId": "P3",
    "difficulty": "Difícil",
    "stem": "Assinale a alternativa em que a palavra NÃO recebe acento gráfico segundo a norma-padrão.",
    "options": {
      "A": "órgão",
      "B": "índice",
      "C": "cônjuge",
      "D": "heroico",
      "E": "censitário"
    },
    "answer": "D",
    "explanation": "Heroico não recebe acento pelo Acordo; os demais recebem.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P4E1",
    "area": "Portugues",
    "topicId": "P4",
    "difficulty": "Fácil",
    "stem": "Na frase \"O recenseador responsável concluiu a visita\", a palavra \"responsável\" é:",
    "options": {
      "A": "verbo",
      "B": "substantivo",
      "C": "adjetivo",
      "D": "advérbio",
      "E": "pronome"
    },
    "answer": "C",
    "explanation": "Qualifica o substantivo recenseador: adjetivo.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P4M1",
    "area": "Portugues",
    "topicId": "P4",
    "difficulty": "Média",
    "stem": "Em \"A coleta cuidadosa garante dados confiáveis\", as palavras \"cuidadosa\" e \"confiáveis\" classificam-se como:",
    "options": {
      "A": "substantivo e adjetivo",
      "B": "adjetivo e adjetivo",
      "C": "advérbio e adjetivo",
      "D": "adjetivo e advérbio",
      "E": "substantivo e advérbio"
    },
    "answer": "B",
    "explanation": "Ambas são adjetivos.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P5M1",
    "area": "Portugues",
    "topicId": "P5",
    "difficulty": "Média",
    "stem": "Assinale a alternativa em que o verbo está corretamente empregado.",
    "options": {
      "A": "Se ele manter a postura, a entrevista fluirá bem.",
      "B": "Se ele mantiver a postura, a entrevista fluirá bem.",
      "C": "Se ele mantesse a postura, a entrevista fluirá bem.",
      "D": "Se ele manterá a postura, a entrevista fluirá bem.",
      "E": "Se ele mantinha a postura, a entrevista fluirá bem."
    },
    "answer": "B",
    "explanation": "Futuro do subjuntivo de manter: mantiver.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P5D1",
    "area": "Portugues",
    "topicId": "P5",
    "difficulty": "Difícil",
    "stem": "Em \"Os questionários foram preenchidos pelo recenseador\", a voz verbal é:",
    "options": {
      "A": "ativa",
      "B": "passiva analítica",
      "C": "passiva sintética",
      "D": "reflexiva",
      "E": "intransitiva"
    },
    "answer": "B",
    "explanation": "Ser + particípio = voz passiva analítica.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P6E1",
    "area": "Portugues",
    "topicId": "P6",
    "difficulty": "Fácil",
    "stem": "Em \"Comprei o manual e o estudei\", o pronome \"o\" retoma:",
    "options": {
      "A": "eu",
      "B": "o manual",
      "C": "o estudo",
      "D": "a compra",
      "E": "ninguém"
    },
    "answer": "B",
    "explanation": "Retoma \"o manual\".",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P6M1",
    "area": "Portugues",
    "topicId": "P6",
    "difficulty": "Média",
    "stem": "Em \"O supervisor entregou o mapa ao recenseador e pediu que ele conferisse o setor\", o pronome \"ele\" retoma:",
    "options": {
      "A": "o supervisor",
      "B": "o mapa",
      "C": "o recenseador",
      "D": "o setor",
      "E": "um termo não mencionado"
    },
    "answer": "C",
    "explanation": "Pelo sentido, refere-se ao recenseador.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P7M1",
    "area": "Portugues",
    "topicId": "P7",
    "difficulty": "Média",
    "stem": "Assinale a alternativa em que a vírgula está empregada corretamente.",
    "options": {
      "A": "O recenseador, visitou o estabelecimento.",
      "B": "O recenseador visitou o estabelecimento, e entregou o comprovante.",
      "C": "No período da manhã, o recenseador visitou três estabelecimentos.",
      "D": "O recenseador visitou, o estabelecimento rural.",
      "E": "Visitou, o recenseador o estabelecimento."
    },
    "answer": "C",
    "explanation": "Adjunto adverbial antecipado separado por vírgula.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P7D1",
    "area": "Portugues",
    "topicId": "P7",
    "difficulty": "Difícil",
    "stem": "A vírgula está corretamente empregada em:",
    "options": {
      "A": "O recenseador que chegou cedo, iniciou a coleta.",
      "B": "O recenseador, que chegou cedo, iniciou a coleta.",
      "C": "O recenseador que, chegou cedo iniciou a coleta.",
      "D": "O recenseador, que chegou cedo iniciou, a coleta.",
      "E": "O recenseador que chegou, cedo iniciou a coleta."
    },
    "answer": "B",
    "explanation": "Oração adjetiva explicativa entre vírgulas.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P8M1",
    "area": "Portugues",
    "topicId": "P8",
    "difficulty": "Média",
    "stem": "Assinale a alternativa que apresenta regência verbal adequada à norma-padrão.",
    "options": {
      "A": "O recenseador assistiu o treinamento ontem.",
      "B": "O recenseador assistiu ao treinamento ontem.",
      "C": "O recenseador aspirou o cargo de supervisor.",
      "D": "O recenseador obedeceu o manual.",
      "E": "O recenseador informou ao produtor que ele deveria sair."
    },
    "answer": "B",
    "explanation": "Assistir (presenciar) = VTI: assistiu ao treinamento.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P8D1",
    "area": "Portugues",
    "topicId": "P8",
    "difficulty": "Difícil",
    "stem": "Assinale a alternativa correta quanto à regência/uso do pronome relativo.",
    "options": {
      "A": "Este é o setor que eu me refiro.",
      "B": "Este é o setor a que eu me refiro.",
      "C": "Este é o setor cujo eu me refiro.",
      "D": "Este é o setor onde eu me refiro.",
      "E": "Este é o setor o qual eu me refiro."
    },
    "answer": "B",
    "explanation": "Referir-se a algo: setor a que eu me refiro.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P9E1",
    "area": "Portugues",
    "topicId": "P9",
    "difficulty": "Fácil",
    "stem": "Assinale a frase com concordância correta.",
    "options": {
      "A": "Os dados foi conferidos.",
      "B": "As informações foram conferidas.",
      "C": "As informações foi conferida.",
      "D": "Os questionário foram conferidos.",
      "E": "As entrevista foram conferida."
    },
    "answer": "B",
    "explanation": "Concordância correta: As informações foram conferidas.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P9M1",
    "area": "Portugues",
    "topicId": "P9",
    "difficulty": "Média",
    "stem": "Assinale a alternativa em que a concordância verbal está correta.",
    "options": {
      "A": "Fazem dois meses que a coleta começou.",
      "B": "Houveram muitos problemas no setor.",
      "C": "Existe muitas dificuldades no caminho.",
      "D": "Faz dois meses que a coleta começou.",
      "E": "Devem haver muitos estabelecimentos."
    },
    "answer": "D",
    "explanation": "Fazer (tempo) é impessoal: Faz dois meses...",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P10M1",
    "area": "Portugues",
    "topicId": "P10",
    "difficulty": "Média",
    "stem": "Assinale a opção que apresenta conectivo adequado para indicar conclusão: \"O produtor não estava no local; ______, o recenseador marcou novo retorno.\"",
    "options": {
      "A": "porém",
      "B": "portanto",
      "C": "embora",
      "D": "porque",
      "E": "mas"
    },
    "answer": "B",
    "explanation": "Portanto indica conclusão.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P10D1",
    "area": "Portugues",
    "topicId": "P10",
    "difficulty": "Difícil",
    "stem": "Em \"O recenseador chegou cedo, porém o informante não estava\", o conectivo \"porém\" estabelece relação de:",
    "options": {
      "A": "adição",
      "B": "oposição/adversidade",
      "C": "conclusão",
      "D": "explicação",
      "E": "causa"
    },
    "answer": "B",
    "explanation": "Porém é conjunção adversativa (oposição).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M1E1",
    "area": "Matematica",
    "topicId": "M1",
    "difficulty": "Fácil",
    "stem": "Um produto custava R$ 200,00 e teve desconto de 10%. O valor do desconto foi:",
    "options": {
      "A": "R$ 10,00",
      "B": "R$ 20,00",
      "C": "R$ 30,00",
      "D": "R$ 40,00",
      "E": "R$ 50,00"
    },
    "answer": "B",
    "explanation": "10% de 200 = 20.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M1M1",
    "area": "Matematica",
    "topicId": "M1",
    "difficulty": "Média",
    "stem": "Em um setor, 60% dos 250 estabelecimentos já foram recenseados. Quantos estabelecimentos ainda faltam recensear?",
    "options": {
      "A": "100",
      "B": "120",
      "C": "130",
      "D": "150",
      "E": "90"
    },
    "answer": "A",
    "explanation": "60% de 250 = 150. Faltam 250-150 = 100.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M1M2",
    "area": "Matematica",
    "topicId": "M1",
    "difficulty": "Média",
    "stem": "Uma equipe cumpriu 85% da meta de 200 visitas. Quantas visitas foram realizadas?",
    "options": {
      "A": "160",
      "B": "165",
      "C": "170",
      "D": "175",
      "E": "180"
    },
    "answer": "C",
    "explanation": "85% de 200 = 170.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M1D1",
    "area": "Matematica",
    "topicId": "M1",
    "difficulty": "Difícil",
    "stem": "Um valor sofreu aumento de 20% e, em seguida, desconto de 20%. Em relação ao valor inicial, o resultado final foi:",
    "options": {
      "A": "igual ao valor inicial",
      "B": "4% maior",
      "C": "4% menor",
      "D": "2% menor",
      "E": "2% maior"
    },
    "answer": "C",
    "explanation": "1,20 x 0,80 = 0,96 (queda de 4%).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M2E1",
    "area": "Matematica",
    "topicId": "M2",
    "difficulty": "Fácil",
    "stem": "1,5 km equivalem a:",
    "options": {
      "A": "150 m",
      "B": "1.500 m",
      "C": "15.000 m",
      "D": "105 m",
      "E": "1.050 m"
    },
    "answer": "B",
    "explanation": "1 km = 1000 m.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M2E2",
    "area": "Matematica",
    "topicId": "M2",
    "difficulty": "Fácil",
    "stem": "2 horas e 30 minutos equivalem a:",
    "options": {
      "A": "130 minutos",
      "B": "150 minutos",
      "C": "180 minutos",
      "D": "230 minutos",
      "E": "250 minutos"
    },
    "answer": "B",
    "explanation": "2h=120 min + 30 = 150.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M2M1",
    "area": "Matematica",
    "topicId": "M2",
    "difficulty": "Média",
    "stem": "Uma área de 2,5 hectares corresponde a quantos metros quadrados? (Considere 1 ha = 10.000 m²)",
    "options": {
      "A": "2.500 m²",
      "B": "25.000 m²",
      "C": "250.000 m²",
      "D": "25.500 m²",
      "E": "2.050 m²"
    },
    "answer": "B",
    "explanation": "2,5 x 10.000 = 25.000 m².",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M2M2",
    "area": "Matematica",
    "topicId": "M2",
    "difficulty": "Média",
    "stem": "Uma estrada rural tem 3,2 km de extensão. Isso corresponde a:",
    "options": {
      "A": "320 m",
      "B": "3.200 m",
      "C": "32.000 m",
      "D": "32 m",
      "E": "3.020 m"
    },
    "answer": "B",
    "explanation": "3,2 x 1000 = 3200 m.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M2D1",
    "area": "Matematica",
    "topicId": "M2",
    "difficulty": "Difícil",
    "stem": "Um tanque tem capacidade de 2,4 m³. Essa capacidade equivale a:",
    "options": {
      "A": "240 litros",
      "B": "2.400 litros",
      "C": "24.000 litros",
      "D": "24 litros",
      "E": "240.000 litros"
    },
    "answer": "B",
    "explanation": "1 m³ = 1000 L, então 2,4 m³ = 2400 L.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M3E1",
    "area": "Matematica",
    "topicId": "M3",
    "difficulty": "Fácil",
    "stem": "Em uma tabela, um município registrou 120 estabelecimentos em 2017 e 150 em 2027. O aumento foi de:",
    "options": {
      "A": "20",
      "B": "25",
      "C": "30",
      "D": "40",
      "E": "50"
    },
    "answer": "C",
    "explanation": "150 - 120 = 30.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M3M1",
    "area": "Matematica",
    "topicId": "M3",
    "difficulty": "Média",
    "stem": "Um gráfico mostra a produção de leite (em mil litros): Fazenda A = 80, Fazenda B = 120, Fazenda C = 100. A média de produção das três fazendas é:",
    "options": {
      "A": "90",
      "B": "95",
      "C": "100",
      "D": "105",
      "E": "110"
    },
    "answer": "C",
    "explanation": "(80+120+100)/3 = 100.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M3M2",
    "area": "Matematica",
    "topicId": "M3",
    "difficulty": "Média",
    "stem": "Uma tabela mostra: Norte 200, Sul 300, Leste 250, Oeste 250. O total é:",
    "options": {
      "A": "900",
      "B": "950",
      "C": "1.000",
      "D": "1.050",
      "E": "1.100"
    },
    "answer": "C",
    "explanation": "Soma = 1000.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M3D1",
    "area": "Matematica",
    "topicId": "M3",
    "difficulty": "Difícil",
    "stem": "Em uma tabela, os valores são: 30, 45, 25 e 50. A porcentagem do valor 45 em relação ao total é:",
    "options": {
      "A": "25%",
      "B": "30%",
      "C": "35%",
      "D": "40%",
      "E": "45%"
    },
    "answer": "B",
    "explanation": "Total=150. 45/150=30%.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M4E1",
    "area": "Matematica",
    "topicId": "M4",
    "difficulty": "Fácil",
    "stem": "O valor de 3 × (8 + 2) é:",
    "options": {
      "A": "26",
      "B": "30",
      "C": "24",
      "D": "32",
      "E": "20"
    },
    "answer": "B",
    "explanation": "(8+2)=10; 3x10=30.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M4E2",
    "area": "Matematica",
    "topicId": "M4",
    "difficulty": "Fácil",
    "stem": "O valor de 1.200 - 450 é:",
    "options": {
      "A": "650",
      "B": "700",
      "C": "750",
      "D": "800",
      "E": "850"
    },
    "answer": "C",
    "explanation": "1200-450=750.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M4M1",
    "area": "Matematica",
    "topicId": "M4",
    "difficulty": "Média",
    "stem": "Um recenseador visitou 18 estabelecimentos por dia durante 5 dias e 12 no sexto dia. O total de visitas foi:",
    "options": {
      "A": "90",
      "B": "96",
      "C": "102",
      "D": "108",
      "E": "112"
    },
    "answer": "C",
    "explanation": "18x5=90; +12=102.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M4D1",
    "area": "Matematica",
    "topicId": "M4",
    "difficulty": "Difícil",
    "stem": "O resultado de 48 ÷ 6 + 2 × 5 é:",
    "options": {
      "A": "50",
      "B": "18",
      "C": "40",
      "D": "20",
      "E": "28"
    },
    "answer": "B",
    "explanation": "48/6=8; 2x5=10; 8+10=18.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M5E1",
    "area": "Matematica",
    "topicId": "M5",
    "difficulty": "Fácil",
    "stem": "A fração 1/2 equivale a:",
    "options": {
      "A": "20%",
      "B": "25%",
      "C": "40%",
      "D": "50%",
      "E": "75%"
    },
    "answer": "D",
    "explanation": "1/2 = 50%.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M5M1",
    "area": "Matematica",
    "topicId": "M5",
    "difficulty": "Média",
    "stem": "O valor de 2/5 + 1/4 é:",
    "options": {
      "A": "3/9",
      "B": "13/20",
      "C": "3/20",
      "D": "8/20",
      "E": "11/20"
    },
    "answer": "B",
    "explanation": "MMC 20: 8/20 + 5/20 = 13/20.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M5D1",
    "area": "Matematica",
    "topicId": "M5",
    "difficulty": "Difícil",
    "stem": "Um produtor vendeu 3/4 de sua produção de 2.400 kg. Quantos quilos foram vendidos?",
    "options": {
      "A": "1.600 kg",
      "B": "1.700 kg",
      "C": "1.800 kg",
      "D": "1.900 kg",
      "E": "2.000 kg"
    },
    "answer": "C",
    "explanation": "2400/4=600; 600x3=1800.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M6E1",
    "area": "Matematica",
    "topicId": "M6",
    "difficulty": "Fácil",
    "stem": "Se x + 5 = 12, então x vale:",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "answer": "C",
    "explanation": "x=7.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M6M1",
    "area": "Matematica",
    "topicId": "M6",
    "difficulty": "Média",
    "stem": "Resolva a equação: 3x + 12 = 39. O valor de x é:",
    "options": {
      "A": "7",
      "B": "8",
      "C": "9",
      "D": "10",
      "E": "11"
    },
    "answer": "C",
    "explanation": "3x=27; x=9.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M6D1",
    "area": "Matematica",
    "topicId": "M6",
    "difficulty": "Difícil",
    "stem": "A soma de um número com seu dobro é 63. Esse número é:",
    "options": {
      "A": "18",
      "B": "19",
      "C": "20",
      "D": "21",
      "E": "22"
    },
    "answer": "D",
    "explanation": "x+2x=63 => 3x=63 => x=21.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M7E1",
    "area": "Matematica",
    "topicId": "M7",
    "difficulty": "Fácil",
    "stem": "O perímetro de um quadrado de lado 6 m é:",
    "options": {
      "A": "12 m",
      "B": "18 m",
      "C": "24 m",
      "D": "30 m",
      "E": "36 m"
    },
    "answer": "C",
    "explanation": "4x6=24 m.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M7M1",
    "area": "Matematica",
    "topicId": "M7",
    "difficulty": "Média",
    "stem": "Um terreno retangular mede 40 m por 25 m. Sua área é:",
    "options": {
      "A": "650 m²",
      "B": "900 m²",
      "C": "1.000 m²",
      "D": "1.200 m²",
      "E": "130 m²"
    },
    "answer": "C",
    "explanation": "40x25=1000 m².",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M7D1",
    "area": "Matematica",
    "topicId": "M7",
    "difficulty": "Difícil",
    "stem": "Uma caixa-dágua em forma de paralelepípedo tem 2 m de comprimento, 1,5 m de largura e 1 m de altura. Seu volume é:",
    "options": {
      "A": "2,5 m³",
      "B": "3,0 m³",
      "C": "3,5 m³",
      "D": "4,0 m³",
      "E": "4,5 m³"
    },
    "answer": "B",
    "explanation": "2 x 1,5 x 1 = 3,0 m³.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M8E1",
    "area": "Matematica",
    "topicId": "M8",
    "difficulty": "Fácil",
    "stem": "Se 2 cadernos custam R$ 18,00, então 5 cadernos, ao mesmo preço, custam:",
    "options": {
      "A": "R$ 36,00",
      "B": "R$ 40,00",
      "C": "R$ 45,00",
      "D": "R$ 50,00",
      "E": "R$ 54,00"
    },
    "answer": "C",
    "explanation": "Unitário 9; 5x9=45.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M8M1",
    "area": "Matematica",
    "topicId": "M8",
    "difficulty": "Média",
    "stem": "Uma receita usa 2 partes de adubo para 5 partes de terra. Se foram usadas 15 partes de terra, a quantidade de adubo necessária é:",
    "options": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7",
      "E": "8"
    },
    "answer": "C",
    "explanation": "2/5=x/15 => x=6.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M8D1",
    "area": "Matematica",
    "topicId": "M8",
    "difficulty": "Difícil",
    "stem": "Uma quantia de R$ 900,00 foi dividida entre Ana e Bruno na razão 2:1. Ana recebeu:",
    "options": {
      "A": "R$ 300,00",
      "B": "R$ 450,00",
      "C": "R$ 500,00",
      "D": "R$ 600,00",
      "E": "R$ 700,00"
    },
    "answer": "D",
    "explanation": "3 partes = 900; 1 parte=300; Ana=600.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M9E1",
    "area": "Matematica",
    "topicId": "M9",
    "difficulty": "Fácil",
    "stem": "Em 2 horas, um trabalhador colhe 30 caixas. Em 4 horas, no mesmo ritmo, ele colherá:",
    "options": {
      "A": "45",
      "B": "50",
      "C": "60",
      "D": "70",
      "E": "80"
    },
    "answer": "C",
    "explanation": "Dobra o tempo, dobra a quantidade.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M9M1",
    "area": "Matematica",
    "topicId": "M9",
    "difficulty": "Média",
    "stem": "Se 4 recenseadores visitam 80 estabelecimentos em um dia, quantos estabelecimentos 7 recenseadores visitam no mesmo ritmo?",
    "options": {
      "A": "120",
      "B": "130",
      "C": "140",
      "D": "150",
      "E": "160"
    },
    "answer": "C",
    "explanation": "4/80=7/x => x=140.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M9D1",
    "area": "Matematica",
    "topicId": "M9",
    "difficulty": "Difícil",
    "stem": "Um carro percorre 240 km em 3 horas, em velocidade constante. Em 5 horas, percorrerá:",
    "options": {
      "A": "360 km",
      "B": "380 km",
      "C": "400 km",
      "D": "420 km",
      "E": "450 km"
    },
    "answer": "C",
    "explanation": "80 km/h; 5h=400 km.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M10E1",
    "area": "Matematica",
    "topicId": "M10",
    "difficulty": "Fácil",
    "stem": "Qual é o menor múltiplo comum de 4 e 6?",
    "options": {
      "A": "6",
      "B": "8",
      "C": "10",
      "D": "12",
      "E": "24"
    },
    "answer": "D",
    "explanation": "MMC(4,6)=12.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M10M1",
    "area": "Matematica",
    "topicId": "M10",
    "difficulty": "Média",
    "stem": "O MMC de 6 e 8 é:",
    "options": {
      "A": "12",
      "B": "18",
      "C": "24",
      "D": "36",
      "E": "48"
    },
    "answer": "C",
    "explanation": "MMC(6,8)=24.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M10D1",
    "area": "Matematica",
    "topicId": "M10",
    "difficulty": "Difícil",
    "stem": "Dois caminhões retornam ao posto a cada 12 e 18 dias. Se saíram juntos hoje, voltarão a sair juntos após:",
    "options": {
      "A": "24 dias",
      "B": "30 dias",
      "C": "36 dias",
      "D": "48 dias",
      "E": "72 dias"
    },
    "answer": "C",
    "explanation": "MMC(12,18)=36.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M11E1",
    "area": "Matematica",
    "topicId": "M11",
    "difficulty": "Fácil",
    "stem": "A média aritmética de 10 e 20 é:",
    "options": {
      "A": "10",
      "B": "12",
      "C": "15",
      "D": "18",
      "E": "20"
    },
    "answer": "C",
    "explanation": "(10+20)/2=15.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M11M1",
    "area": "Matematica",
    "topicId": "M11",
    "difficulty": "Média",
    "stem": "As notas de um candidato em 5 simulados foram 6, 7, 8, 5 e 9. A média aritmética é:",
    "options": {
      "A": "6,5",
      "B": "7,0",
      "C": "7,2",
      "D": "7,5",
      "E": "8,0"
    },
    "answer": "B",
    "explanation": "35/5=7,0.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M11D1",
    "area": "Matematica",
    "topicId": "M11",
    "difficulty": "Difícil",
    "stem": "A média de 4 números é 12. Somando-se um quinto número, a média passa a 14. O quinto número é:",
    "options": {
      "A": "18",
      "B": "20",
      "C": "22",
      "D": "24",
      "E": "26"
    },
    "answer": "C",
    "explanation": "Soma inicial 48. Nova soma 70. Quinto = 22.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T1M4",
    "area": "Tecnicos",
    "topicId": "T1",
    "difficulty": "Média",
    "stem": "A criação de animais silvestres em cativeiro, com autorização, para fins econômicos, enquadra-se no Censo Agro como:",
    "options": {
      "A": "atividade não recenseável",
      "B": "atividade agropecuária/florestal recenseável conforme o caso",
      "C": "apenas pesquisa científica, nunca recenseável",
      "D": "produtor sem área sempre",
      "E": "atividade urbana obrigatoriamente"
    },
    "answer": "B",
    "explanation": "Explorações econômicas agro/florestais/aquícolas podem ser recenseáveis; silvicultura/animais silvestres podem se enquadrar conforme definição.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T2E3",
    "area": "Tecnicos",
    "topicId": "T2",
    "difficulty": "Fácil",
    "stem": "O geocódigo do setor censitário permite:",
    "options": {
      "A": "identificar unicamente o setor dentro da hierarquia territorial",
      "B": "calcular a renda do produtor",
      "C": "substituir o mapa do setor",
      "D": "identificar o nome do recenseador",
      "E": "dispensar o descritivo"
    },
    "answer": "A",
    "explanation": "Geocódigo identifica unicamente o setor na hierarquia territorial.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T3M4",
    "area": "Tecnicos",
    "topicId": "T3",
    "difficulty": "Média",
    "stem": "Quando o estabelecimento está em mais de um setor censitário, mas no mesmo município, a entrevista deve:",
    "options": {
      "A": "ser duplicada em todos os setores sem critério",
      "B": "seguir a regra da sede (ou maior parte das terras), vinculando corretamente a coleta",
      "C": "ser feita apenas no setor urbano",
      "D": "ser ignorada no setor rural",
      "E": "ser transferida para outro município"
    },
    "answer": "B",
    "explanation": "Aplica-se a regra de sede/maior parte das terras e o controle territorial adequado.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T4M3",
    "area": "Tecnicos",
    "topicId": "T4",
    "difficulty": "Média",
    "stem": "O manual do recenseador serve para:",
    "options": {
      "A": "substituir o DMC",
      "B": "orientar procedimentos e conceitos para a coleta",
      "C": "definir salários",
      "D": "registrar respostas dos produtores",
      "E": "mapear os limites municipais"
    },
    "answer": "B",
    "explanation": "Manual orienta conceitos e procedimentos de coleta.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T5E2",
    "area": "Tecnicos",
    "topicId": "T5",
    "difficulty": "Fácil",
    "stem": "O CEP é um componente do:",
    "options": {
      "A": "questionário econômico",
      "B": "endereço",
      "C": "mapa municipal",
      "D": "geocódigo do setor",
      "E": "perímetro do setor"
    },
    "answer": "B",
    "explanation": "CEP compõe o endereço.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T6M3",
    "area": "Tecnicos",
    "topicId": "T6",
    "difficulty": "Média",
    "stem": "A sigla ACS, na estrutura do Censo Agro, significa:",
    "options": {
      "A": "Agente Censitário de Setor",
      "B": "Agente Censitário Supervisor",
      "C": "Analista de Coleta Setorial",
      "D": "Agente de Controle Social",
      "E": "Agência Censitária Estadual"
    },
    "answer": "B",
    "explanation": "ACS = Agente Censitário Supervisor.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T7M3",
    "area": "Tecnicos",
    "topicId": "T7",
    "difficulty": "Média",
    "stem": "O guia-intérprete pode ser utilizado na coleta em PCTs para:",
    "options": {
      "A": "substituir o recenseador na entrevista",
      "B": "auxiliar a comunicação e o acesso culturalmente adequado",
      "C": "alterar respostas do questionário",
      "D": "definir o geocódigo",
      "E": "dispensar a autorização de entrada"
    },
    "answer": "B",
    "explanation": "Auxilia comunicação e mediação cultural, sem substituir procedimentos.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T8E2",
    "area": "Tecnicos",
    "topicId": "T8",
    "difficulty": "Fácil",
    "stem": "A imagem de satélite no trabalho de campo ajuda principalmente a:",
    "options": {
      "A": "identificar forma, localização e referências do território",
      "B": "calcular automaticamente a produção",
      "C": "substituir toda entrevista",
      "D": "definir o nome do produtor",
      "E": "preencher o questionário"
    },
    "answer": "A",
    "explanation": "Ajuda na orientação espacial: forma, tamanho, localização, referências.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T9E2",
    "area": "Tecnicos",
    "topicId": "T9",
    "difficulty": "Fácil",
    "stem": "O primeiro Censo Agropecuário no Brasil foi realizado em:",
    "options": {
      "A": "1872",
      "B": "1920",
      "C": "1940",
      "D": "1950",
      "E": "1960"
    },
    "answer": "B",
    "explanation": "Primeiro Censo Agro: 1920.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T10M2",
    "area": "Tecnicos",
    "topicId": "T10",
    "difficulty": "Média",
    "stem": "O Distrito Federal, na divisão político-administrativa, possui situação especial porque:",
    "options": {
      "A": "é um município agrícola",
      "B": "não é estado nem município, mas UF com características próprias",
      "C": "não participa do Censo Agro",
      "D": "é dividido em municípios",
      "E": "é subordinado a Goiás"
    },
    "answer": "B",
    "explanation": "DF é UF com natureza jurídica própria.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T11M2",
    "area": "Tecnicos",
    "topicId": "T11",
    "difficulty": "Média",
    "stem": "As agências do IBGE têm papel importante porque:",
    "options": {
      "A": "apenas vendem publicações",
      "B": "apoiam a presença institucional e operacional do IBGE nos municípios",
      "C": "substituem as SES em todas as funções legais",
      "D": "realizam somente pesquisas agrícolas",
      "E": "são temporárias apenas no Censo"
    },
    "answer": "B",
    "explanation": "Agências dão capilaridade à rede do IBGE.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T12E1",
    "area": "Tecnicos",
    "topicId": "T12",
    "difficulty": "Fácil",
    "stem": "Quem cria animais em via pública sem área própria pode ser enquadrado como:",
    "options": {
      "A": "não recenseável",
      "B": "produtor sem área",
      "C": "funcionário público",
      "D": "arrendatário",
      "E": "indústria"
    },
    "answer": "B",
    "explanation": "Caso típico de produtor sem área.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T13D1",
    "area": "Tecnicos",
    "topicId": "T13",
    "difficulty": "Difícil",
    "stem": "A latitude 0° corresponde a:",
    "options": {
      "A": "Meridiano de Greenwich",
      "B": "Linha do Equador",
      "C": "Trópico de Capricórnio",
      "D": "Círculo Polar Ártico",
      "E": "Trópico de Câncer"
    },
    "answer": "B",
    "explanation": "Latitude 0° é a Linha do Equador; longitude 0° é Greenwich.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "T14D1",
    "area": "Tecnicos",
    "topicId": "T14",
    "difficulty": "Difícil",
    "stem": "A silvicultura (exploração florestal plantada) entra no Censo Agro porque:",
    "options": {
      "A": "é atividade industrial",
      "B": "é atividade de produção florestal no escopo agro/florestal/aquícola",
      "C": "substitui a agricultura",
      "D": "ocorre só em área urbana",
      "E": "não envolve estabelecimento"
    },
    "answer": "B",
    "explanation": "O Censo Agro inclui atividades florestais.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1E3",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Fácil",
    "stem": "Leia: \"Antes de iniciar a entrevista, o recenseador deve se identificar e explicar o objetivo da coleta.\" A ação recomendada é:",
    "options": {
      "A": "iniciar sem explicações",
      "B": "identificar-se e explicar o objetivo",
      "C": "pedir documentos antes de qualquer fala",
      "D": "delegar a entrevista ao informante",
      "E": "ocultar o objetivo da pesquisa"
    },
    "answer": "B",
    "explanation": "O trecho recomenda identificação e explicação do objetivo.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P1M4",
    "area": "Portugues",
    "topicId": "P1",
    "difficulty": "Média",
    "stem": "No período \"O trabalho foi cansativo, mas produziu bons resultados\", a conjunção \"mas\" indica:",
    "options": {
      "A": "causa",
      "B": "adição",
      "C": "oposição",
      "D": "conclusão",
      "E": "condição"
    },
    "answer": "C",
    "explanation": "Mas = adversidade/oposição.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P2M2",
    "area": "Portugues",
    "topicId": "P2",
    "difficulty": "Média",
    "stem": "A palavra \"cessão\" (ato de ceder) diferencia-se de \"seção\" por ser um caso de:",
    "options": {
      "A": "sinonímia",
      "B": "antonímia",
      "C": "homonímia/paronímia (conforme classificação tradicional)",
      "D": "polissemia idêntica",
      "E": "derivação imprópria"
    },
    "answer": "C",
    "explanation": "Cessão/seção/sessão são palavras parecidas na pronúncia/grafia (homônimos/parônimos).",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P3M2",
    "area": "Portugues",
    "topicId": "P3",
    "difficulty": "Média",
    "stem": "A grafia correta é:",
    "options": {
      "A": "previlégio",
      "B": "privilégio",
      "C": "previlégioo",
      "D": "previlegio",
      "E": "privelegio"
    },
    "answer": "B",
    "explanation": "Forma correta: privilégio.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P4M2",
    "area": "Portugues",
    "topicId": "P4",
    "difficulty": "Média",
    "stem": "Em \"O recenseador trabalha diariamente\", a palavra \"diariamente\" é:",
    "options": {
      "A": "adjetivo",
      "B": "substantivo",
      "C": "advérbio",
      "D": "pronome",
      "E": "preposição"
    },
    "answer": "C",
    "explanation": "Advérbio de tempo/frequência.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P5M2",
    "area": "Portugues",
    "topicId": "P5",
    "difficulty": "Média",
    "stem": "Assinale a alternativa com emprego correto do verbo.",
    "options": {
      "A": "Quando ele ver o erro, vai corrigir.",
      "B": "Quando ele vir o erro, vai corrigir.",
      "C": "Quando ele ver o erro, corrigirá-o-á.",
      "D": "Quando ele vim o erro, vai corrigir.",
      "E": "Quando ele vindo o erro, vai corrigir."
    },
    "answer": "B",
    "explanation": "Futuro do subjuntivo de ver: quando ele vir.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P6M2",
    "area": "Portugues",
    "topicId": "P6",
    "difficulty": "Média",
    "stem": "Em \"Entreguei os formulários ao supervisor e os revisei depois\", o pronome \"os\" retoma:",
    "options": {
      "A": "o supervisor",
      "B": "os formulários",
      "C": "a entrega",
      "D": "o recenseador",
      "E": "os dias"
    },
    "answer": "B",
    "explanation": "Retoma \"os formulários\".",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P7M2",
    "area": "Portugues",
    "topicId": "P7",
    "difficulty": "Média",
    "stem": "A pontuação está correta em:",
    "options": {
      "A": "Recenseador, faça a conferência dos dados.",
      "B": "Recenseador faça, a conferência dos dados.",
      "C": "Recenseador faça a conferência, dos dados.",
      "D": "Recenseador faça a conferência dos, dados.",
      "E": "Recenseador faça a conferência dos dados,."
    },
    "answer": "A",
    "explanation": "Vocativo \"Recenseador\" separado por vírgula.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P8M2",
    "area": "Portugues",
    "topicId": "P8",
    "difficulty": "Média",
    "stem": "Assinale a alternativa com regência correta.",
    "options": {
      "A": "Prefiro mais café do que chá.",
      "B": "Prefiro café a chá.",
      "C": "Prefiro café do que chá.",
      "D": "Prefiro mais café a chá.",
      "E": "Prefiro café que chá."
    },
    "answer": "B",
    "explanation": "Preferir X a Y (sem \"mais\", sem \"do que\").",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P9M2",
    "area": "Portugues",
    "topicId": "P9",
    "difficulty": "Média",
    "stem": "A concordância nominal está correta em:",
    "options": {
      "A": "É proibido entrada de pessoas estranhas.",
      "B": "É proibida a entrada de pessoas estranhas.",
      "C": "É proibido a entrada de pessoas estranhas.",
      "D": "É proibida entrada de pessoas estranhas.",
      "E": "É proibidas a entrada de pessoas estranhas."
    },
    "answer": "B",
    "explanation": "Com artigo \"a entrada\", concorda: proibida.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "P10E1",
    "area": "Portugues",
    "topicId": "P10",
    "difficulty": "Fácil",
    "stem": "Um parágrafo bem construído deve apresentar:",
    "options": {
      "A": "frases sem relação entre si",
      "B": "ideias organizadas com coerência e conexão",
      "C": "apenas palavras difíceis",
      "D": "somente uma palavra",
      "E": "repetição sem propósito"
    },
    "answer": "B",
    "explanation": "Coesão e coerência organizam o parágrafo.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M1E2",
    "area": "Matematica",
    "topicId": "M1",
    "difficulty": "Fácil",
    "stem": "50% de 80 é:",
    "options": {
      "A": "20",
      "B": "30",
      "C": "40",
      "D": "50",
      "E": "60"
    },
    "answer": "C",
    "explanation": "Metade de 80 = 40.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M1M3",
    "area": "Matematica",
    "topicId": "M1",
    "difficulty": "Média",
    "stem": "Um valor de R$ 500,00 aumentou 12%. O novo valor é:",
    "options": {
      "A": "R$ 512,00",
      "B": "R$ 540,00",
      "C": "R$ 560,00",
      "D": "R$ 600,00",
      "E": "R$ 620,00"
    },
    "answer": "C",
    "explanation": "12% de 500=60; 500+60=560.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M2M3",
    "area": "Matematica",
    "topicId": "M2",
    "difficulty": "Média",
    "stem": "3.500 metros equivalem a:",
    "options": {
      "A": "0,35 km",
      "B": "3,5 km",
      "C": "35 km",
      "D": "350 km",
      "E": "3,05 km"
    },
    "answer": "B",
    "explanation": "3500/1000=3,5 km.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M3E2",
    "area": "Matematica",
    "topicId": "M3",
    "difficulty": "Fácil",
    "stem": "Em um gráfico, a categoria A tem 40 e a B tem 60. O total é:",
    "options": {
      "A": "80",
      "B": "90",
      "C": "100",
      "D": "110",
      "E": "120"
    },
    "answer": "C",
    "explanation": "40+60=100.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M4M2",
    "area": "Matematica",
    "topicId": "M4",
    "difficulty": "Média",
    "stem": "Um lote tem 1.250 mudas. Foram plantadas 785. Restaram:",
    "options": {
      "A": "455",
      "B": "465",
      "C": "475",
      "D": "485",
      "E": "495"
    },
    "answer": "B",
    "explanation": "1250-785=465.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M5M2",
    "area": "Matematica",
    "topicId": "M5",
    "difficulty": "Média",
    "stem": "Quanto é 3/8 de 64?",
    "options": {
      "A": "16",
      "B": "18",
      "C": "20",
      "D": "24",
      "E": "32"
    },
    "answer": "D",
    "explanation": "64/8=8; 8x3=24.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M6M2",
    "area": "Matematica",
    "topicId": "M6",
    "difficulty": "Média",
    "stem": "Se 2x - 4 = 10, então x é:",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "answer": "C",
    "explanation": "2x=14; x=7.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M7M2",
    "area": "Matematica",
    "topicId": "M7",
    "difficulty": "Média",
    "stem": "A área de um triângulo de base 10 cm e altura 6 cm é:",
    "options": {
      "A": "16 cm²",
      "B": "30 cm²",
      "C": "60 cm²",
      "D": "32 cm²",
      "E": "40 cm²"
    },
    "answer": "B",
    "explanation": "(10x6)/2=30.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M8M2",
    "area": "Matematica",
    "topicId": "M8",
    "difficulty": "Média",
    "stem": "Em um mapa, 2 cm representam 10 km. Quantos km representam 7 cm?",
    "options": {
      "A": "25",
      "B": "30",
      "C": "35",
      "D": "40",
      "E": "45"
    },
    "answer": "C",
    "explanation": "2/10=7/x => x=35.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M9M2",
    "area": "Matematica",
    "topicId": "M9",
    "difficulty": "Média",
    "stem": "Com 3 kg de ração, alimenta-se 12 animais. Para 20 animais, são necessários:",
    "options": {
      "A": "4 kg",
      "B": "5 kg",
      "C": "6 kg",
      "D": "7 kg",
      "E": "8 kg"
    },
    "answer": "B",
    "explanation": "3/12=x/20 => 12x=60 => x=5.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M10M2",
    "area": "Matematica",
    "topicId": "M10",
    "difficulty": "Média",
    "stem": "O MDC de 12 e 18 é:",
    "options": {
      "A": "2",
      "B": "3",
      "C": "6",
      "D": "9",
      "E": "12"
    },
    "answer": "C",
    "explanation": "Divisores comuns: 1,2,3,6. Maior=6.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  },
  {
    "id": "M11M2",
    "area": "Matematica",
    "topicId": "M11",
    "difficulty": "Média",
    "stem": "A média de 4, 6, 10 e 20 é:",
    "options": {
      "A": "8",
      "B": "9",
      "C": "10",
      "D": "11",
      "E": "12"
    },
    "answer": "C",
    "explanation": "40/4=10.",
    "source": "Prática estilo Cesgranrio (alinhada ao edital 03/2026 e apostila Censo Agro 2027)"
  }
];
