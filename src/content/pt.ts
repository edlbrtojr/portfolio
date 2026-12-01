import type { Content } from "./types";

// Regras do texto (revisões de 2026-11-25, pedidas pelo Edilberto):
// - A home é uma página escrita em primeira pessoa, não um molde de seções
//   repetido ("01 · rótulo", título-slogan, chips, botão). Rótulos são uma
//   palavra em minúsculas; serviços entram no texto, não numa grade de cards.
// - Sem faixa de KPI e sem contagem de inventário (bases, pipelines, telas,
//   testes). O lake ganha fonte nova em um dia, e número interno não diz nada
//   a quem lê. Nenhum dos portfólios de referência pesquisados usava isso.
// - Lake e plataforma foram feitos com a equipe do Observatório, com o
//   Edilberto como desenvolvedor principal. Nunca escrever "sozinho" nesses
//   dois. No Milix, sim: ele é o único desenvolvedor.
// - Mostrar o que ele faz sem comparar com outros profissionais.
// - Detalhe de bastidor (chaves, SSO) só no currículo e na stack, não no texto.
// O PDF do currículo segue as mesmas regras; por ser datado, pode citar
// "3 clínicas pagantes".
// - Nada que envelheça sozinho (pedido de 2026-12-01): sem "hoje", "agora",
//   "acabei de", "já", "estou começando" nem intervalo que termina no ano
//   corrente ("2025–2026" vira "desde 2025"). Número medido leva o período
//   em datas fixas. O site pode passar meses sem ser atualizado, e o texto
//   tem de continuar verdadeiro até a situação de fato mudar.

export const pt: Content = {
  locale: "pt",
  meta: {
    title: "Edilberto Lima Jr. · Full-stack e engenharia de dados",
    description:
      "Desenvolvedor full-stack e engenheiro de dados em Rio Branco, AC. Desenvolvedor principal do data lake e da plataforma de dados do Observatório da Indústria do Acre, e criador do Milix, um SaaS para clínicas.",
  },
  nav: {
    work: "trabalho",
    now: "o que faço",
    contact: "contato",
    resume: "Currículo",
    switchLang: "EN",
    switchLangHref: "/en",
    skip: "Pular para o conteúdo",
    menuOpen: "menu e contato",
    menuClose: "fechar",
    mainLabel: "Principal",
  },
  chart: {
    colophon: "Desenhei e programei este site em Rio Branco, com Next.js e three.js.",
  },
  hero: {
    name: "Edilberto Lima Jr.",
    line: "Desenvolvedor full-stack e engenheiro de dados em Rio Branco, no Acre.",
    cta: { work: "ver o trabalho", contact: "falar no WhatsApp" },
    portraitAlt: "Edilberto sorrindo, de óculos e camisa clara, na frente de uma parede de folhagem tropical.",
  },
  bio: [
    [
      "Oi, eu sou o Edilberto. Faço sistemas inteiros: busco o dado onde ele estiver, organizo num ",
      { text: "data lake", term: "Um depósito central onde dados de várias fontes ficam guardados, limpos e prontos para consulta." },
      " e entrego numa tela que alguém usa no dia seguinte.",
    ],
    [
      "Sou o desenvolvedor principal do ",
      { text: "data lake", href: "/projetos/observatorio-data-lake" },
      " e da ",
      { text: "plataforma de dados", href: "/projetos/observatorio-plataforma" },
      " do ",
      { text: "Observatório da Indústria do Acre", href: "https://observatorio.fieac.org.br" },
      ", junto com a equipe de lá. Fora dele, criei o ",
      { text: "Milix", href: "/projetos/milix" },
      ", um sistema para clínicas que eu programo, vendo e atendo.",
    ],
    [
      // A frase ensina a ler a página e tem de ser verdade: todo termo com
      // nota leva número (link não leva), na home e nos cases. Se tirar as
      // notas, tire a frase.
      "Antes de programar, dei aula de inglês na rede estadual. Ficou a mania de explicar: termo técnico, aqui, vem com nota.",
    ],
  ],
  work: { label: "trabalho", more: "mais coisas que fiz", open: "ver o projeto" },
  projects: [
    {
      slug: "observatorio-data-lake",
      title: "Data lake do Observatório",
      toponym: { name: "Data Lake", note: "Observatório da Indústria do Acre" },
      rank: "capital",
      line: "Junta dados públicos de emprego, comércio e empresas num lugar só.",
      // A relação ("no Observatório") mora no kicker; o case não repete a nota do topônimo.
      kicker: "Engenharia de dados no Observatório · em produção",
      year: "desde 2025",
      role: "Arquitetura e desenvolvimento principal",
      summary:
        "A base de dados do Observatório da Indústria do Acre, no Azure. Recebe dados públicos de emprego, comércio exterior e empresas, limpa, confere e deixa tudo pronto para dashboards e relatórios. Liderei a arquitetura e o desenvolvimento, junto com a equipe do Observatório.",
      stack: ["Python", "PySpark", "Databricks", "Delta Lake", "Unity Catalog", "Azure Data Factory", "Azure Data Explorer", "ADLS Gen2", "KQL"],
      links: [],
      shots: [
        {
          src: "/images/projects/capturas/lake-panorama-exportacoes.png",
          alt: "Capa da apresentação Panorama das Exportações do Acre 2021–2025, com exportações subindo de US$ 48,8 mi para US$ 98,8 mi",
          width: 1920,
          height: 1080,
        },
      ],
      details: {
        overview:
          "O Observatório da Indústria do Acre publica análises sobre emprego, comércio exterior e empresas do estado, e tudo isso depende de dado público. O lake faz a parte pesada: baixa a fonte, guarda o original, limpa, confere e publica no Azure Data Explorer. É de lá que a plataforma, os boletins e os relatórios consultam, em KQL.",
        decisions: [
          {
            problem: "Testar pipeline direto na nuvem custa dinheiro a cada execução.",
            choice: "Escrevi um engine em Python que roda igual na minha máquina e no Databricks. Todo pipeline passa pelos testes locais antes de subir, sem gastar nada.",
          },
          {
            problem: "Cada órgão publica num formato diferente.",
            choice: "Toda fonte segue o mesmo molde de estágios (bronze, silver e gold), com catálogos separados para desenvolvimento e produção. Fonte nova repete o molde em vez de inventar outro.",
          },
          {
            problem: "Reprocessar um mês não pode duplicar linha.",
            choice: "As cargas são idempotentes e cada arquivo bruto ganha um hash SHA-256. Rodar de novo dá o mesmo resultado.",
          },
          {
            problem: "O Azure Data Explorer cobra por hora ligado.",
            choice: "Uma automação desliga o cluster fora do horário de uso.",
          },
        ],
        results: [
          "Em produção, orquestrado pelo Azure Data Factory com gatilhos diários e mensais.",
          "Processa RAIS, CAGED, Comex Stat, Receita Federal, INSS, IBGE e outras fontes públicas.",
          "Alimenta os dashboards da plataforma, o boletim mensal de comércio exterior e o relatório Panorama das Exportações do Acre 2021–2025.",
        ],
      },
    },
    {
      slug: "observatorio-plataforma",
      title: "Plataforma do Observatório",
      // "Plataforma" sozinho não dizia de quê; a bio já a chama de plataforma de dados.
      toponym: { name: "Plataforma de Dados", note: "Observatório da Indústria do Acre" },
      rank: "capital",
      line: "Onde empresários e gestores do Acre consultam esses dados.",
      kicker: "Full-stack no Observatório · em produção",
      year: "desde 2025",
      role: "Desenvolvedor principal",
      summary:
        "O site onde empresários e gestores consultam os dados do Observatório. Dashboards de emprego, salário, exportação e empresas do Acre, relatórios e resumos com IA, sem precisar baixar uma planilha. Sou o desenvolvedor principal, junto com a equipe do Observatório.",
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle ORM", "Azure Data Explorer", "Microsoft Entra ID", "Vercel AI SDK", "Vitest", "Playwright"],
      links: [{ label: "observatorio.fieac.org.br", href: "https://observatorio.fieac.org.br" }],
      shots: [
        {
          src: "/images/projects/capturas/plataforma-landing.png",
          alt: "Página inicial do Observatório da Indústria do Acre, com um globo destacando o Acre",
          width: 1440,
          height: 900,
        },
        {
          src: "/images/projects/capturas/plataforma-radar-panorama.png",
          alt: "Dashboard Radar de Salários: remuneração mediana, cobertura e distribuição dos vínculos da RAIS por faixa de salário mínimo",
          width: 1440,
          height: 1000,
          // O dashboard termina em ~700 px; o resto da captura é fundo branco.
          frame: "2 / 1",
        },
      ],
      details: {
        overview:
          "A plataforma tem um portal público, uma área logada com dashboards, relatórios e apresentações, e um painel de administração. Todo número de dashboard vem do lake, consultado na hora no Azure Data Explorer. Há dashboards de emprego formal, contratações, comércio exterior, empresas, acidentes de trabalho e finanças municipais, entre outros.",
        decisions: [
          {
            problem: "Copiar o lake para o banco da aplicação dobraria o custo e deixaria número velho na tela.",
            choice: "As consultas vão em KQL direto ao Azure Data Explorer, com o filtro aplicado lá. A aplicação recebe só o resultado.",
          },
          {
            problem: "Nem todo usuário pode ver tudo, e alguns acessos têm data para acabar.",
            choice: "Login com Microsoft Entra ID e permissão por usuário ou grupo, recurso e ação, com vigência e trilha de auditoria.",
          },
          {
            problem: "Usar IA sobre os dados sem a conta sair do controle.",
            choice: "Vercel AI SDK com Anthropic, OpenAI e Google atrás de um limite de uso.",
          },
          {
            problem: "Com dezenas de módulos, uma mudança quebra outra sem ninguém ver.",
            choice: "Testes com Vitest e Playwright, e CI/CD no GitHub Actions e no Azure DevOps com desenvolvimento, homologação e produção separados.",
          },
        ],
        results: [
          "No ar em observatorio.fieac.org.br.",
          "Além dos dashboards: newsletter, CMS de notícias, apresentações compartilhadas por link assinado e um hub de demandas.",
        ],
      },
    },
    {
      slug: "milix",
      title: "Milix",
      // "meu", sozinho, não dizia o que o Milix é; "produto próprio" diz.
      toponym: { name: "Milix", note: "produto próprio" },
      rank: "capital",
      line: "Meu sistema para clínicas, com atendimento por IA no WhatsApp.",
      tag: "produto próprio",
      kicker: "SaaS próprio · com clientes pagantes",
      year: "desde 2025",
      role: "Fundador e único desenvolvedor",
      summary:
        "Sistema de gestão para clínicas: agenda, prontuário, financeiro e nota fiscal, com um agente de IA que atende os pacientes no WhatsApp. É o meu produto. Faço o código, a venda e o suporte, e ele tem clínicas pagando.",
      stack: ["Next.js", "TypeScript", "Convex", "Asaas", "WhatsApp Cloud API", "OpenAI", "Vercel AI SDK", "Vitest", "Playwright"],
      links: [{ label: "milix.app", href: "https://milix.app" }],
      shots: [
        {
          src: "/images/projects/capturas/milix-demo.png",
          alt: "Demonstração do Milix com dados fictícios: agenda do dia ao lado de uma conversa de WhatsApp em que a paciente confirma o horário",
          width: 1280,
          height: 800,
        },
        {
          src: "/images/projects/capturas/milix-landing.png",
          alt: "Página inicial do Milix: Sua clínica. Tudo em sintonia.",
          width: 1280,
          height: 800,
        },
      ],
      details: {
        overview:
          "O Milix cobre o caminho do paciente, da primeira mensagem no WhatsApp ao fechamento do caixa. Cada clínica é um cliente isolado e pode ter várias filiais. A primeira versão, o Smilix, rodava em Supabase, Stripe e Docker numa VPS. Reescrevi a base numa arquitetura mais fácil de testar e de evoluir.",
        decisions: [
          {
            problem: "Uma clínica não pode ver o dado de outra, nem por engano.",
            choice: "Toda tabela carrega a clínica, e toda chamada pública passa por um único ponto de entrada que confere identidade, permissão e plano, nessa ordem.",
          },
          {
            problem: "Com o código crescendo rápido, cedo ou tarde aparece um atalho.",
            choice: "Um teste estrutural quebra o build se surgir chamada pública fora desse ponto de entrada.",
          },
          {
            problem: "Plano, add-on e período de teste precisam cobrar sozinhos.",
            choice: "Cobrança recorrente no Asaas, com planos mensais e anuais, add-ons, período de teste e webhooks.",
          },
          {
            problem: "Paciente manda áudio e escreve o nome do procedimento do jeito dele.",
            choice: "Agente na Cloud API oficial da Meta, com transcrição de áudio, busca semântica por embeddings e um gateway próprio de LLM.",
          },
          {
            problem: "Evoluir sozinho sem quebrar o que já está em produção.",
            choice: "Testes com Vitest e Playwright no produto inteiro, e cada decisão de arquitetura registrada num ADR.",
          },
        ],
        results: [
          "Clínicas pagantes usando no dia a dia.",
          "O ciclo inteiro de um produto: construir, vender, implantar com importação de pacientes e dar suporte.",
        ],
      },
    },
    {
      // Fatos do repositório convokator (pasta BuscaDiarios-v2) e da página
      // pública em 2026-12-01. O texto anterior descrevia o protótipo só em
      // Python, de antes do painel. As capturas são da página pública: o painel
      // logado mostra nomes reais de quem assina e por isso fica de fora.
      // O texto não promete preço nem data. Estratégia, concorrentes e a
      // discussão jurídica da spec ficam fora daqui.
      slug: "convokator",
      title: "Convokator",
      toponym: { name: "Convokator", note: "produto próprio" },
      rank: "cidade",
      line: "Avisa quem passou em concurso quando o nome sai no diário oficial.",
      tag: "produto próprio",
      kicker: "SaaS próprio · no ar, por convite",
      year: "2026",
      role: "Fundador e desenvolvedor",
      summary:
        "Quem passa em concurso pode ser convocado meses depois, por um ato publicado só no diário oficial e com prazo curto para responder. O Convokator lê os diários do Acre duas vezes por dia e manda um e-mail quando o nome da pessoa aparece, com o trecho, a página e o link da edição. Está no ar desde novembro de 2026, com acesso por convite.",
      stack: ["Python", "httpx", "pypdfium2", "Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Resend", "pytest", "Vitest"],
      links: [{ label: "convokator.edilberto.dev.br", href: "https://convokator.edilberto.dev.br" }],
      shots: [
        {
          src: "/images/projects/capturas/convokator-apresentacao.png",
          alt: "Página de apresentação do Convokator: o título \"Seu nome no diário oficial, avisado por e-mail\" e, ao lado, um recorte de diário com o nome Fulana de Tal da Silva grifado e o carimbo \"alerta enviado\"",
          width: 2560,
          height: 1600,
        },
        {
          src: "/images/projects/capturas/convokator-busca.png",
          alt: "Seção \"A busca que o Ctrl+F não faz\": três recortes de diário mostram o nome quebrado na linha, o nome com e sem acento e a comparação pela palavra inteira",
          width: 2560,
          height: 1600,
        },
        {
          src: "/images/projects/capturas/convokator-alerta.png",
          alt: "Exemplo do e-mail de alerta, com duas ocorrências separadas por diário, cada uma com data, página, trecho e o link para abrir a publicação",
          width: 2560,
          height: 1600,
        },
      ],
      details: {
        overview:
          "É a reescrita, como produto, do Busca Diários, um script que eu fiz para procurar termos nos diários oficiais do Acre. A pessoa cadastra um nome e as formas como ele pode sair escrito. Às 8h e às 14h o Convokator baixa as edições novas do Diário Oficial do Acre, do diário do TJAC, do DJEN e do Querido Diário, e compara cada página com todos os nomes. O que achou vai por e-mail e fica guardado no painel, com o nome grifado no trecho.",
        decisions: [
          {
            problem: "Consultar o site de cada diário para cada pessoa não se sustenta: os sites são lentos e a maioria nem tem busca por nome.",
            choice: "Cada edição é baixada uma vez e comparada com os nomes de todos os monitores. O custo cresce com o número de diários, não com o de pessoas.",
          },
          {
            problem: "O Ctrl+F do leitor de PDF procura a sequência exata de letras. No Diário Oficial do Acre, 76% das páginas têm palavra partida por hífen no fim da linha.",
            choice: "O texto do diário e o nome cadastrado passam pela mesma limpeza antes da comparação: as metades da palavra se juntam, e acento e caixa alta deixam de contar.",
          },
          {
            problem: "\"Ana de Tal\" não pode disparar com \"Mariana de Tal\", e um sobrenome sozinho casaria com gente demais.",
            choice: "A comparação é pela palavra inteira, e cada forma do nome precisa ter pelo menos duas palavras.",
          },
          {
            problem: "\"Não achei\" e \"não consegui ler o diário hoje\" são coisas diferentes.",
            choice: "Cada rodada registra no banco o resultado de cada fonte. A fonte que falhou aparece em erro no painel, em vez de parecer um dia sem novidade.",
          },
        ],
        results: [
          "No ar desde 27 de novembro de 2026, em convokator.edilberto.dev.br, com o Acre como piloto.",
          "Do fim de agosto ao fim de novembro de 2026, o Diário Oficial do Acre publicou 75 edições e 11.419 páginas. Todas são lidas, inclusive a seção dos 22 municípios.",
          "Cada pessoa acompanha até 10 nomes, com até 5 formas de escrita para cada um.",
        ],
      },
    },
    {
      slug: "distribuidora-flow",
      title: "Distribuidora Flow",
      toponym: { name: "Distribuidora Flow", note: "freelance" },
      rank: "cidade",
      line: "Pedidos pelo WhatsApp, caixa e entregas de uma distribuidora de bebidas.",
      tag: "freelance",
      kicker: "Freelance · em produção",
      year: "2025",
      role: "Desenvolvedor full-stack",
      summary:
        "Caixa, estoque e pedidos de uma distribuidora de bebidas. Um chatbot recebe os pedidos no WhatsApp, o painel mostra cada um em tempo real e o entregador recebe a rota no celular.",
      stack: ["React", "TypeScript", "Supabase", "OpenAI", "WhatsApp API", "Redis", "XState", "Google Maps"],
      links: [],
      shots: [],
      diagram: "order-flow",
      details: {
        overview:
          "Sistema para uma distribuidora de bebidas: frente de caixa, estoque e atendimento pelo WhatsApp. O chatbot conversa com o cliente, monta o pedido e avisa cada etapa pela API oficial do WhatsApp. No painel, os pedidos andam num quadro Kanban em tempo real, e o entregador recebe a rota pelo Google Maps.",
        decisions: [
          {
            problem: "Chatbot que inventa produto ou preço dá prejuízo.",
            choice: "Toda resposta passa por validação com Zod, limiar de confiança e guardrails contra alucinação.",
          },
          {
            problem: "Conversa e pedido têm muitas etapas, e é fácil um deles se perder no meio.",
            choice: "Uma máquina de estados em XState controla o fluxo da conversa e as fases do pedido.",
          },
          {
            problem: "WhatsApp, painel e entregador precisam ver o mesmo pedido ao mesmo tempo.",
            choice: "Supabase Realtime em todas as telas e sessões do bot no Redis, com expiração.",
          },
          {
            problem: "Casco retornável some quando ninguém controla.",
            choice: "Controle de retornáveis com rastreamento e aviso automático.",
          },
        ],
        results: [
          "Em uso diário no caixa, no estoque e nos pedidos.",
          "Pedidos de clientes reais entram pelo chatbot sem ninguém digitar.",
          "Cada pedido é rastreado da mensagem no WhatsApp até a entrega.",
        ],
      },
    },
    {
      slug: "biblioteca-de-processos",
      title: "Biblioteca de Processos",
      toponym: { name: "Biblioteca de Processos", note: "freelance" },
      rank: "cidade",
      line: "Árvores de decisão para o suporte de um provedor de internet.",
      tag: "freelance",
      kicker: "Freelance · em produção",
      year: "2025",
      role: "Desenvolvedor full-stack",
      summary:
        "Base de conhecimento de um provedor de internet. O atendente segue uma árvore de decisão passo a passo, e o gestor monta e corrige esses fluxos num editor visual, sem chamar desenvolvedor.",
      stack: ["Next.js", "React", "TypeScript", "Drizzle ORM", "PostgreSQL", "NextAuth", "React Flow", "TipTap"],
      links: [],
      shots: [],
      diagram: "decision-tree",
      details: {
        overview:
          "O suporte de um provedor de internet precisava que todo atendente resolvesse o mesmo problema do mesmo jeito. A Biblioteca guarda os processos como árvores de decisão: o atendente responde às perguntas e chega à solução. Gestores editam os fluxos num editor visual e escrevem artigos num editor de texto rico. Cada setor vê o que é dele.",
        decisions: [
          {
            problem: "Gestor sem formação técnica precisa montar fluxo sozinho.",
            choice: "Editor em React Flow com nós próprios e layout automático com dagre. O gestor arrasta e liga os passos.",
          },
          {
            problem: "Cada setor só pode ver o próprio conteúdo.",
            choice: "NextAuth com JWT e permissão por setor filtrando todo o conteúdo.",
          },
          {
            problem: "Saber quais processos ajudam de verdade.",
            choice: "O visualizador registra o caminho do atendente pelos nós, e um log de acesso mostra o que é mais usado.",
          },
        ],
        results: [
          "Em produção no servidor do cliente.",
          "Gestores criam e atualizam processos sem depender de desenvolvedor.",
          "O atendimento segue o mesmo padrão em todos os setores.",
        ],
      },
    },
    {
      slug: "vizu-eleicoes",
      title: "Vizu Eleições",
      toponym: { name: "Vizu Eleições", note: "projeto pessoal" },
      rank: "cidade",
      line: "As eleições no Acre, do estado inteiro até a seção eleitoral.",
      tag: "projeto pessoal",
      kicker: "Projeto pessoal · dados públicos",
      year: "2026",
      role: "Autor",
      summary:
        "Os resultados das eleições no Acre, do estado inteiro até a seção eleitoral. Mapa, ranking e comparação de candidatos com dados do TSE, sobre um ETL em Python que gera sempre o mesmo resultado.",
      stack: ["Python", "Next.js", "TypeScript", "Convex", "MapLibre", "Vitest", "Playwright"],
      links: [],
      shots: [
        {
          src: "/images/projects/capturas/vizu-mapa.png",
          alt: "Mapa municipal do Acre colorido pela opção mais votada para governador, com resumo de votos ao lado",
          width: 1440,
          height: 900,
        },
      ],
      details: {
        overview:
          "Um pipeline em Python prepara os resultados do TSE, importa no Convex e mostra em mapas, rankings e comparações, do estado inteiro até uma seção, com exportação em CSV.",
        decisions: [
          {
            problem: "Rodar o ETL duas vezes não pode dar resultados diferentes.",
            choice: "Preparação determinística com hashes SHA-256: a segunda execução gera exatamente os mesmos arquivos.",
          },
          {
            problem: "Importação longa cai no meio.",
            choice: "Importação em lotes com ponto de retomada, que pode ser repetida sem duplicar.",
          },
          {
            problem: "Total errado num mapa eleitoral é pior do que mapa nenhum.",
            choice: "Os totais são conferidos automaticamente entre o Python e o banco, e o mapa usa a malha municipal do IBGE 2025 no MapLibre.",
          },
        ],
        // Sem contagem de locais, municípios e candidatos: é inventário, não resultado.
        results: ["Consultável do estado inteiro até a seção eleitoral, em todos os municípios do Acre."],
      },
    },
    {
      // Saiu da lista "mais coisas que fiz" e ganhou página: está pronto, no
      // ar e com o código aberto. As capturas são as do README do repositório.
      slug: "gerador-de-qrcode",
      title: "Gerador de QR Code",
      toponym: { name: "Gerador de QR Code", note: "código aberto" },
      rank: "cidade",
      line: "QR codes de Pix, Wi-Fi e WhatsApp com a cara da marca, feitos no navegador.",
      tag: "código aberto",
      kicker: "Projeto pessoal · código aberto · no ar",
      year: "2026",
      role: "Autor",
      summary:
        "Gera QR codes de Pix, Wi-Fi, WhatsApp, Instagram, Google Maps ou qualquer link, com as cores e o logo da marca, prontos para imprimir. Roda inteiro no navegador: nada do que a pessoa digita vai para um servidor.",
      stack: ["TypeScript", "Vite", "qr-code-styling", "node:test", "GitHub Actions", "GitHub Pages", "Docker"],
      links: [{ label: "edlbrtojr.github.io/Gerador-De-QRCode", href: "https://edlbrtojr.github.io/Gerador-De-QRCode/" }],
      shots: [
        {
          src: "/images/projects/capturas/qrcode-wifi.png",
          alt: "Gerador de QR Code no tema escuro: atalhos de Link, Pix, WiFi, WhatsApp, Instagram e Google Maps, o formulário da rede WiFi e a prévia do QR azul com o símbolo de WiFi no centro",
          width: 2560,
          height: 1600,
        },
        {
          src: "/images/projects/capturas/qrcode-estilo.png",
          alt: "Aba de estilo no tema claro: seis paletas prontas, cores dos módulos e dos cantos, e um QR terracota com o logo do Instagram no centro",
          width: 2560,
          height: 1600,
        },
      ],
      details: {
        overview:
          "Quem tem um comércio quer um QR de Pix no balcão ou de Wi-Fi na parede, sem fazer cadastro e sem entregar a chave Pix a um site desconhecido. Este é uma página só: a pessoa escolhe o que o QR vai abrir, preenche campos simples, acerta cores, formato e logo, e baixa em PNG ou SVG.",
        decisions: [
          {
            problem: "Chave Pix e senha do Wi-Fi não deveriam passar pelo servidor de ninguém.",
            choice: "Não existe servidor. O QR é montado e desenhado no navegador, e depois de carregada a página funciona até sem internet.",
          },
          {
            problem: "Um QR de Pix montado errado simplesmente não paga.",
            choice: "O conteúdo segue o BR Code campo a campo, e o cálculo do código de verificação é testado contra o exemplo do manual do Banco Central.",
          },
          {
            problem: "Ninguém deveria precisar saber o formato técnico de um QR de Wi-Fi.",
            choice: "Atalhos com campos simples montam o formato certo, inclusive quando o nome ou a senha da rede têm caracteres especiais.",
          },
          {
            problem: "Logo grande e cor clara deixam o QR bonito e, às vezes, ilegível.",
            choice: "A prévia se redesenha a cada ajuste, e as opções avançadas deixam subir a correção de erro antes de imprimir.",
          },
        ],
        results: [
          "No ar no GitHub Pages, publicado a cada mudança pelo GitHub Actions.",
          "Código aberto, sob licença MIT.",
          "Funciona no celular e segue o tema claro ou escuro do aparelho.",
        ],
      },
    },
  ],
  archive: [
    { title: "Smilix", year: "2025", description: "A primeira versão do Milix, só para dentistas." },
    { title: "Dados fiscais das prefeituras do Acre", year: "2026", description: "Os portais de transparência dos municípios do Acre numa base só." },
    { title: "Apresentações de dados", year: "2026", description: "Apresentações do Observatório em HTML, como o Panorama das Exportações do Acre." },
    { title: "Skills para agentes de IA", year: "2026", description: "Ensina o Claude Code e o Codex a trabalhar do jeito da equipe." },
    // O Gerador de QR Code saiu daqui: agora tem página (ver projects).
    { title: "Busca Diários", year: "2024", description: "Procura termos dentro dos diários oficiais do Acre. Virou o Convokator.", href: "https://github.com/edlbrtojr/BuscaDiarios" },
    { title: "Service desk do Sistema FIEAC", year: "2024", description: "Tirou os pedidos internos do e-mail e do papel." },
    { title: "Intranet do Sistema FIEAC", year: "2024", description: "Refeita no SharePoint moderno, com web parts próprias." },
  ],
  now: {
    label: "o que faço",
    body: [
      [
        "No Observatório, coloco bases novas no lake e painéis novos na plataforma. No Milix, cuido das clínicas que usam o sistema e do que elas pedem. E criei o ",
        { text: "Convokator", href: "/projetos/convokator" },
        ", que avisa quem passou em concurso quando o nome sai no diário oficial.",
      ],
      [
        // As notas aqui explicam o serviço a quem vai contratar, não a quem programa.
        "Também pego projetos para empresas: sistemas sob medida, ",
        {
          text: "atendimento com IA no WhatsApp",
          term: "Um assistente que responde o cliente no WhatsApp a qualquer hora, marca horário ou anota pedido, e chama uma pessoa quando precisa.",
        },
        ", ",
        { text: "dashboards", term: "Painéis com os números do negócio, atualizados sozinhos, no lugar da planilha que alguém monta toda semana." },
        " e ",
        {
          text: "automações",
          term: "Tarefa repetida que o computador passa a fazer sozinho: gerar o relatório, mandar o aviso, levar o dado de um sistema para outro.",
        },
        ".",
      ],
    ],
    signature: "Rio Branco, AC",
  },
  past: {
    label: "antes",
    steps: [
      { year: "2016", title: "Letras", text: "Licenciatura em língua inglesa na Universidade Federal do Acre." },
      { year: "2021", title: "Sala de aula", text: "Professor de inglês na rede estadual, enquanto cursava Sistemas de Informação na Estácio. No mesmo ano, um estágio de help desk na Uninorte." },
      { year: "2023", title: "Suporte", text: "Estagiário de TI na UNITEC, do Sistema FIEAC: chamados e os primeiros aplicativos internos." },
      { year: "2024", title: "Automação", text: "Assistente de TI: Power Apps, Power Automate, Python e a reforma da intranet do Sistema FIEAC." },
      { year: "2025", title: "Dados", text: "Analista de TI no Observatório da Indústria, à frente do data lake e da plataforma. E o Milix, por conta própria." },
    ],
    tools: "No dia a dia: Python, PySpark, Databricks, Azure, TypeScript, Next.js e PostgreSQL.",
  },
  contact: {
    label: "contato",
    invite: ["Se a sua empresa roda em planilha e WhatsApp, ", { text: "me chama", href: "whatsapp" }, "."],
    // Cada canal diz para que serve: quem chega sabe qual escolher.
    channels: [
      [{ text: "WhatsApp", href: "whatsapp" }, ", o jeito mais rápido de falar comigo"],
      [{ text: "edlbrtojr@gmail.com", href: "email" }, ", clique para copiar"],
      [{ text: "Currículo em PDF", href: "resume:pt" }, " (também em ", { text: "inglês", href: "resume:en" }, ")"],
      [{ text: "LinkedIn", href: "https://www.linkedin.com/in/edilbertolimajr/" }, ", experiência e formação"],
      [{ text: "GitHub", href: "https://github.com/edlbrtojr" }, ", código aberto"],
    ],
    copied: "copiado",
  },
  // Definições curtas, em português de conversa, sem jargão novo dentro da
  // explicação. O termo tem de estar escrito igual no texto do case.
  glossary: [
    { term: "pipeline", note: "Uma sequência automática de passos que leva o dado da fonte até onde ele é usado: baixar, limpar, conferir, publicar." },
    { term: "Azure Data Explorer", note: "Banco de dados da Microsoft feito para consultar muito dado depressa. É onde fica o que já está pronto para usar." },
    { term: "KQL", note: "A linguagem de consulta do Azure Data Explorer. Parece SQL, mas foi feita para volumes grandes." },
    { term: "Databricks", note: "Plataforma na nuvem que processa muito dado em paralelo, dividindo o trabalho entre várias máquinas." },
    { term: "bronze, silver e gold", note: "Três estágios do dado: bronze é o original como chegou, silver é o limpo e conferido, gold é o pronto para gráfico e relatório." },
    { term: "idempotentes", note: "Rodar de novo não muda nada: a segunda execução dá o mesmo resultado da primeira, sem duplicar." },
    { term: "SHA-256", note: "Uma impressão digital do arquivo. Se um único byte mudar, a impressão muda." },
    { term: "cluster", note: "O conjunto de máquinas na nuvem que responde às consultas. Enquanto está ligado, cobra." },
    { term: "Microsoft Entra ID", note: "O login corporativo da Microsoft: a pessoa entra com a mesma conta do trabalho." },
    { term: "trilha de auditoria", note: "O registro de quem acessou ou mudou o quê, e quando." },
    { term: "CI/CD", note: "Testes e publicação automáticos a cada mudança no código, antes de ela chegar a quem usa." },
    { term: "homologação", note: "Uma cópia do sistema onde a mudança é conferida antes de ir para o ar." },
    { term: "ponto de entrada", note: "Uma porta só, por onde toda chamada passa. Com uma porta, a conferência não tem como ser esquecida em algum canto." },
    { term: "teste estrutural", note: "Um teste que olha o formato do código, não o resultado: falha se alguém abrir um caminho fora da regra." },
    { term: "webhooks", note: "Avisos que um sistema manda sozinho para outro quando algo acontece, como um pagamento confirmado." },
    { term: "embeddings", note: "Texto transformado em números que guardam o sentido. Assim o sistema acha o procedimento mesmo escrito de outro jeito." },
    { term: "gateway próprio de LLM", note: "Uma camada minha entre o sistema e os modelos de IA: dá para trocar de fornecedor e controlar o custo sem mexer no resto." },
    { term: "ADR", note: "Um texto curto que registra uma decisão de arquitetura: o que foi escolhido, por quê e o que ficou de fora." },
    { term: "Kanban", note: "Um quadro em colunas, como novo, em preparo e saiu para entrega, em que cada pedido anda de uma coluna para a outra." },
    { term: "Zod", note: "Uma biblioteca que confere se um dado tem o formato esperado antes de ele ser usado." },
    { term: "guardrails contra alucinação", note: "Travas que barram a resposta da IA quando ela cita algo que não existe nos dados." },
    { term: "máquina de estados", note: "Um mapa de todas as etapas possíveis e de como se passa de uma para outra. O pedido nunca fica numa etapa que não existe." },
    { term: "Supabase Realtime", note: "Um recurso que avisa todas as telas abertas assim que um dado muda, sem precisar recarregar." },
    { term: "árvores de decisão", note: "Perguntas encadeadas: cada resposta leva à próxima pergunta, até chegar à solução." },
    { term: "JWT", note: "Um crachá digital assinado, conferido a cada pedido, que diz quem é a pessoa e o que ela pode ver." },
    { term: "determinística", note: "Mesma entrada, mesma saída, sempre." },
    { term: "ponto de retomada", note: "Uma marca de até onde a importação chegou. Se cair, ela recomeça dali, e não do zero." },
    { term: "BR Code", note: "O formato do Pix copia e cola, definido pelo Banco Central. É o texto que o QR de Pix carrega." },
    { term: "correção de erro", note: "Informação repetida dentro do QR. Quanto mais alta, mais o código aguenta sujeira, dobra ou um logo por cima e ainda é lido." },
  ],
  // Os "20 segundos" são medidos: o teste de game/course.test.mjs quebra se a
  // descida sair da faixa de 17 a 24 s. "bruto, limpo, pronto" são bronze,
  // silver e gold em palavra comum, as mesmas do glossário acima.
  game: {
    start: "ou desça o rio de canoa",
    startNote: "joguinho de 20 segundos",
    label: "Jogo: descer o rio de canoa",
    hintMouse: "Mova o mouse ou use as setas ← →. Espaço pausa.",
    hintTouch: "Arraste o dedo para os lados",
    rule: "Pegue os dados. Desvie dos erros.",
    stages: ["bruto", "limpo", "pronto"],
    // As definições de bronze, silver e gold do glossário, encurtadas para caber no placar.
    stageNotes: ["o dado como chegou da fonte", "conferido e sem sujeira", "virou gráfico"],
    aboard: "na canoa",
    quit: "sair",
    sound: "som",
    paused: "Pausado",
    resume: "continuar",
    spaceKey: "espaço",
    routeLabel: "o caminho da sua canoa, da nascente à foz",
    doneTitle: "{n} de {total} dados entregues.",
    perfectTitle: "Todos os {total} dados entregues.",
    doneBody: "Você pegou dado bruto lá em cima e o seu caminho pelo rio virou este gráfico. É o que eu faço no trabalho.",
    emptyTitle: "A canoa chegou vazia.",
    emptyBody: "Dado bruto escapa fácil. Na segunda descida já se pega o jeito.",
    again: "descer de novo",
    close: "fechar",
  },
  ui: {
    visitSite: "Abrir o site",
    stack: "Stack",
    role: "Papel",
    // "voltar à carta" e "rio abaixo" pediam que o visitante decifrasse a
    // metáfora para saber aonde o link leva. A metáfora fica na forma. O link
    // leva ao topônimo do projeto, dentro de "trabalho": o rótulo diz isso
    // ("todos os projetos" prometia uma lista que não existe).
    back: "voltar ao trabalho",
    overview: "Contexto",
    decisions: "Decisões",
    problem: "Problema",
    choice: "O que fiz",
    results: "Resultados",
    nextProject: "próximo projeto",
    notFoundTitle: "Aqui o mapa acaba.",
    notFoundBody: "A página que você procurou não existe ou mudou de endereço.",
    notFoundCta: "Voltar ao início",
  },
};
