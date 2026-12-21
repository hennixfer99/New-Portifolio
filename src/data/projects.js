import kenzieHub from "../imgs/kenzieHub.png";
import myPlant from "../imgs/myPlant.png";
import torre from "../imgs/torre.png";
import pokemonShop from "../imgs/pokemonShop.png";
import recikle from "../imgs/recikle.png";
import komercio from "../imgs/komercio.png";
import routerBrasil from "../imgs/routerBrasil.png";
import neverline from "../imgs/neverline.png";
import finanbertyLight from "../imgs/finanberty-light.jpg";
import finanbertyDark from "../imgs/finanberty-dark.jpg";

// category: "fullstack", "front" ou "back" (define em qual grupo o projeto aparece)
// imageDark: opcional, capa usada no tema escuro (image fica para o claro)
// description: texto ou lista de parágrafos
// repo / deploy: deixe null quando não houver repositório público ou versão online
const projects = [
    {
        id: "finanberty",
        category: "fullstack",
        image: finanbertyLight,
        imageDark: finanbertyDark,
        repo: null, // repositório privado
        deploy: "https://finanberty.com.br",
        tech: [
            "Next.js",
            "TypeScript",
            "NestJS",
            "PostgreSQL",
            "TypeORM",
            "JWT",
            "Docker",
            "Tailwind CSS",
        ],
        title: { pt: "Finanberty", en: "Finanberty", es: "Finanberty" },
        // descrição longa: um parágrafo por item
        description: {
            pt: [
                "Meu Trabalho de Conclusão de Curso em Tecnologia em Sistemas para Internet na Fatec Rubens Lara (2026), que virou produto em produção com mais de 20 usuários cadastrados. É uma plataforma de controle financeiro pessoal com entradas e contas que viram o mês sozinhas, cartões com faturas e parcelas, investimentos da B3, do exterior, cripto e renda fixa, caixinhas com metas, estudo de mercado e uso compartilhado em família.",
                "Desenvolvi tudo sozinho, do banco de dados ao deploy. O front-end é em Next.js com TypeScript, responsivo, com tema claro e escuro e três idiomas. O back-end é uma API REST em NestJS com TypeORM e PostgreSQL, com login por JWT, confirmação de conta e redefinição de senha por e-mail, dados sensíveis criptografados em repouso com AES-256-GCM e medidas alinhadas à LGPD.",
                "Integrei cotações e proventos pela brapi e o histórico do dólar pelo Banco Central, com rotinas agendadas que atualizam as cotações duas vezes por dia. Também fiz a importação de faturas de cartão em PDF e CSV, um assistente com IA restrito a perguntas sobre finanças e o empacotamento em Docker, com métricas no Google Analytics e SEO acompanhado no Search Console.",
                "O maior desafio foi calcular os dividendos corretamente, inclusive de ativos já vendidos. A venda total apagava a posição e o usuário perdia o histórico de proventos. Passei a encerrar a posição em vez de excluí-la e a calcular o direito a cada provento pela data-com, buscando o histórico na API quando a fonte principal falha.",
            ],
            en: [
                "My final project for the Internet Systems Technology degree at Fatec Rubens Lara (2026), which became a live product with more than 20 registered users. It is a personal finance platform with income and bills that roll over to the next month automatically, credit cards with statements and installments, investments in Brazilian stocks, international assets, crypto and fixed income, savings goals, market research and shared family use.",
                "I built it entirely on my own, from the database to deployment. The front end uses Next.js with TypeScript, is responsive and has light and dark themes in three languages. The back end is a REST API in NestJS with TypeORM and PostgreSQL, with JWT login, account confirmation and password reset by email, sensitive data encrypted at rest with AES-256-GCM and measures aligned with Brazil's LGPD data protection law.",
                "I integrated stock quotes and dividend data from brapi and the US dollar history from Brazil's Central Bank, with scheduled jobs that refresh quotes twice a day. I also built credit card statement import from PDF and CSV files, an AI assistant limited to finance questions, and Docker packaging, with Google Analytics metrics and SEO tracked in Search Console.",
                "The biggest challenge was calculating dividends correctly, including for assets already sold. Selling a whole position used to delete it, and users lost the history of dividends they had received. I changed it to close the position instead of deleting it and to determine eligibility for each payout by the record date, fetching the history from the API when the main source fails.",
            ],
            es: [
                "Mi Trabajo de Fin de Grado en Tecnología en Sistemas para Internet en la Fatec Rubens Lara (2026), que se convirtió en un producto en producción con más de 20 usuarios registrados. Es una plataforma de control financiero personal con ingresos y cuentas que pasan solos al mes siguiente, tarjetas con resúmenes y cuotas, inversiones en la bolsa de Brasil, el exterior, cripto y renta fija, metas de ahorro, estudio de mercado y uso compartido en familia.",
                "Lo desarrollé completamente solo, desde la base de datos hasta el despliegue. El front-end está hecho en Next.js con TypeScript, es responsivo y tiene tema claro y oscuro en tres idiomas. El back-end es una API REST en NestJS con TypeORM y PostgreSQL, con inicio de sesión por JWT, confirmación de cuenta y restablecimiento de contraseña por correo, datos sensibles cifrados en reposo con AES-256-GCM y medidas alineadas con la LGPD, la ley brasileña de protección de datos.",
                "Integré cotizaciones y dividendos a través de brapi y el historial del dólar del Banco Central de Brasil, con tareas programadas que actualizan las cotizaciones dos veces al día. También desarrollé la importación de resúmenes de tarjeta en PDF y CSV, un asistente con IA limitado a preguntas sobre finanzas y el empaquetado en Docker, con métricas en Google Analytics y SEO seguido en Search Console.",
                "El mayor desafío fue calcular correctamente los dividendos, incluso de activos ya vendidos. La venta total borraba la posición y el usuario perdía el historial de dividendos recibidos. Pasé a cerrar la posición en lugar de eliminarla y a calcular el derecho a cada pago por la fecha de corte, buscando el historial en la API cuando la fuente principal falla.",
            ],
        },
    },
    {
        id: "kenzie-hub",
        category: "front",
        image: kenzieHub,
        repo: "https://github.com/Kenzie-Academy-Brasil-Developers/react-entrega-s2-kenzie-hub-hennixfer99",
        deploy: "https://react-entrega-s2-kenzie-hub-hennixfer99.vercel.app",
        tech: ["React", "JavaScript", "API REST", "Toastify"],
        title: { pt: "Kenzie Hub", en: "Kenzie Hub", es: "Kenzie Hub" },
        description: {
            pt: "Projeto individual no estilo mimic, desenvolvido como exercício introdutório em React. O objetivo foi aplicar os primeiros conceitos da biblioteca seguindo um layout pré-definido no Figma. A aplicação permite que o usuário se cadastre, adicione tecnologias e classifique seu nível de conhecimento em cada uma delas. Desenvolvido em uma semana.",
            en: "Individual mimic-style project built as an introductory React exercise. The goal was to apply the library's first concepts while following a predefined Figma layout. Users can sign up, add technologies and rate their skill level in each one. Built in one week.",
            es: "Proyecto individual de tipo mimic, desarrollado como ejercicio introductorio de React. El objetivo fue aplicar los primeros conceptos de la biblioteca siguiendo un diseño predefinido en Figma. La aplicación permite al usuario registrarse, agregar tecnologías y clasificar su nivel de conocimiento en cada una. Desarrollado en una semana.",
        },
    },
    {
        id: "pokemon-shop",
        category: "front",
        image: pokemonShop,
        repo: "https://github.com/hennixfer99/PokemonShop",
        deploy: "https://pokemon-shop-v2.vercel.app/",
        tech: ["React", "Redux", "Thunk", "JavaScript", "Particles"],
        title: { pt: "Pokemon Shop", en: "Pokemon Shop", es: "Pokemon Shop" },
        description: {
            pt: "Projeto individual autoral que simula um e-commerce. Produzido em cinco dias, começou com um mockup simples e todo o código seguiu esse estilo definido previamente. Foi onde comecei a praticar Redux e Thunk.",
            en: "Individual original project that simulates an e-commerce store. Built in five days, it started from a simple mockup and all the code followed that predefined style. It's where I started practicing Redux and Thunk.",
            es: "Proyecto individual de autoría propia que simula un e-commerce. Producido en cinco días, comenzó con un mockup sencillo y todo el código siguió ese estilo definido previamente. Fue donde empecé a practicar Redux y Thunk.",
        },
    },
    {
        id: "torre-de-hanoi",
        category: "front",
        image: torre,
        repo: "https://github.com/hennixfer99/torre-de-hanoi",
        deploy: "https://hennixfer99.github.io/torre-de-hanoi/",
        tech: ["JavaScript", "HTML", "CSS", "DOM"],
        title: { pt: "Torre de Hanoi", en: "Tower of Hanoi", es: "Torres de Hanói" },
        description: {
            pt: "Projeto individual autoral: o jogo Torre de Hanoi com três níveis de dificuldade. Produzido em duas semanas para praticar manipulação do DOM, JavaScript e design responsivo.",
            en: "Individual original project: the Tower of Hanoi game with three difficulty levels. Built in two weeks to practice DOM manipulation, JavaScript and responsive design.",
            es: "Proyecto individual de autoría propia: el juego Torres de Hanói con tres niveles de dificultad. Desarrollado en dos semanas para practicar manipulación del DOM, JavaScript y diseño responsivo.",
        },
    },
    {
        id: "my-plant",
        category: "front",
        image: myPlant,
        repo: "https://github.com/hennixfer99/M3-ProjetoCapstone--Alex-Grupo3",
        deploy: "https://m3-projeto-capstone-alex-grupo3-paulo-david.vercel.app",
        tech: ["React", "Styled Components", "Node.js", "Fake API", "Scrum"],
        title: { pt: "My Plant", en: "My Plant", es: "My Plant" },
        description: {
            pt: "Projeto em grupo autoral, entregue no encerramento de módulo do curso e organizado com Scrum. O design web e mobile foi criado no Figma, e uma fake API em Node.js armazenava os dados das plantas. A proposta é um espaço para amantes de plantas trocarem mudas, aprenderem cuidados e interagirem num ambiente minimalista e acolhedor. Atuei principalmente no desenvolvimento, assumindo a maior parte da implementação.",
            en: "Original group project delivered at the end of a course module and organized with Scrum. The web and mobile design was created in Figma, and a Node.js fake API stored the plant data. The idea is a space where plant lovers can trade cuttings, learn how to care for their plants and interact in a minimal, welcoming environment. I focused mainly on development and took on most of the implementation.",
            es: "Proyecto grupal de autoría propia, entregado al cierre de un módulo del curso y organizado con Scrum. El diseño web y móvil se creó en Figma, y una fake API en Node.js almacenaba los datos de las plantas. La propuesta es un espacio para que los amantes de las plantas intercambien esquejes, aprendan cuidados e interactúen en un ambiente minimalista y acogedor. Me enfoqué principalmente en el desarrollo y asumí la mayor parte de la implementación.",
        },
    },
    {
        id: "router-brasil",
        category: "front",
        image: routerBrasil,
        repo: "https://github.com/hennixfer99/RouterBrasil",
        deploy: "https://hennixfer99.github.io/RouterBrasil/",
        tech: ["HTML", "CSS", "JavaScript"],
        title: { pt: "Router Brasil", en: "Router Brasil", es: "Router Brasil" },
        description: {
            pt: "Projeto autoral para a empresa Router Brasil, com o objetivo de deixar o site mais acessível e responsivo, usando HTML, CSS e JavaScript puros.",
            en: "Original project for the company Router Brasil, aimed at making its website more accessible and responsive using plain HTML, CSS and JavaScript.",
            es: "Proyecto de autoría propia para la empresa Router Brasil, con el objetivo de hacer su sitio más accesible y responsivo usando HTML, CSS y JavaScript puros.",
        },
    },
    {
        id: "neverline",
        category: "front",
        image: neverline,
        repo: "https://github.com/hennixfer99/Neverline-1.0",
        deploy: null,
        tech: ["Playwright", "JavaScript", "Node.js", "Express"],
        title: { pt: "Neverline 1.0", en: "Neverline 1.0", es: "Neverline 1.0" },
        description: {
            pt: "Projeto autoral que automatiza lições de inglês com um bot que realiza as atividades propostas, usando Playwright, JavaScript, Node.js e Express.",
            en: "Original project that automates English lessons with a bot that completes the assigned activities, using Playwright, JavaScript, Node.js and Express.",
            es: "Proyecto de autoría propia que automatiza lecciones de inglés con un bot que realiza las actividades propuestas, usando Playwright, JavaScript, Node.js y Express.",
        },
    },
    {
        id: "recikle",
        category: "back",
        image: recikle,
        repo: "https://github.com/vitorschmidt/Recikle",
        deploy: null,
        tech: ["Python", "Django", "Django REST Framework", "Docker", "PostgreSQL"],
        title: { pt: "Recikle", en: "Recikle", es: "Recikle" },
        description: {
            pt: "Projeto em grupo autoral, entregue no encerramento de módulo e organizado com Scrum e dailys de alinhamento. Estruturado com diagramas e Docker para os containers, é uma API que informa os dias e horários da coleta de lixo reciclável, útil para quem acabou de se mudar ou esqueceu os horários. Também permite que empresas de coleta instalem rastreadores nos veículos para o usuário acompanhar a coleta. Participei ativamente do desenvolvimento da API e da organização do fluxo de trabalho do time.",
            en: "Original group project delivered at the end of a module, organized with Scrum and daily stand-ups. Structured with diagrams and Docker containers, it's an API that tells users the days and times of recycling pickup, handy for anyone who just moved or forgot the schedule. It also lets collection companies install trackers in their trucks so users can follow the pickup. I actively worked on the API and on organizing the team's workflow.",
            es: "Proyecto grupal de autoría propia, entregado al cierre de un módulo y organizado con Scrum y dailies de alineación. Estructurado con diagramas y contenedores Docker, es una API que informa los días y horarios de la recolección de residuos reciclables, útil para quien acaba de mudarse u olvidó los horarios. También permite que las empresas de recolección instalen rastreadores en sus vehículos para que el usuario siga la recolección. Participé activamente en el desarrollo de la API y en la organización del flujo de trabajo del equipo.",
        },
    },
    {
        id: "komercio",
        category: "back",
        image: komercio,
        repo: "https://github.com/Kenzie-Academy-Brasil-Developers/m5-sprint5-komercio-hennixfer99",
        deploy: null,
        tech: ["Python", "Django", "Django REST Framework", "PostgreSQL"],
        title: { pt: "Komercio", en: "Komercio", es: "Komercio" },
        description: {
            pt: "Projeto no estilo mimic para fixar e aprender testes em Django. A API foi construída com Python, Django REST Framework e PostgreSQL, com foco em testes automatizados para garantir a qualidade e o funcionamento.",
            en: "Mimic-style project to learn and practice testing in Django. The API was built with Python, Django REST Framework and PostgreSQL, with a focus on automated tests to ensure quality and correct behavior.",
            es: "Proyecto de tipo mimic para aprender y practicar pruebas en Django. La API se construyó con Python, Django REST Framework y PostgreSQL, con foco en pruebas automatizadas para garantizar la calidad y el funcionamiento.",
        },
    },
];

export default projects;
