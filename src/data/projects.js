import kenzieHub from "../imgs/kenzieHub.png";
import myPlant from "../imgs/myPlant.png";
import torre from "../imgs/torre.png";
import pokemonShop from "../imgs/pokemonShop.png";
import recikle from "../imgs/recikle.png";
import komercio from "../imgs/komercio.png";
import routerBrasil from "../imgs/routerBrasil.png";
import neverline from "../imgs/neverline.png";
// TODO: trocar pela captura real do Finanberty (mesmo nome de arquivo)
import finanberty from "../imgs/finanberty.png";

// category: "fullstack", "front" ou "back" (define em qual grupo o projeto aparece)
// repo / deploy: deixe null quando não houver repositório público ou versão online
const projects = [
    {
        id: "finanberty",
        category: "fullstack",
        image: finanberty,
        repo: null,
        deploy: "https://finanberty.com.br",
        tech: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Tailwind CSS"],
        title: { pt: "Finanberty", en: "Finanberty", es: "Finanberty" },
        description: {
            pt: "Meu Trabalho de Conclusão de Curso, que virou produto em produção com mais de 15 usuários controlando suas finanças. Plataforma de controle financeiro pessoal que reúne entradas, contas com virada automática do mês, cartões com faturas e parcelas, leitor de fatura em PDF, investimentos (B3, exterior, cripto e renda fixa com IOF e IR calculados), caixinhas com metas, estudo de mercado e simuladores de financiamento e consórcio. Permite uso compartilhado em família com permissões de ver ou editar e está disponível em português, inglês e espanhol. Idealizei e desenvolvi o projeto de ponta a ponta, do front-end em Next.js ao back-end em NestJS com PostgreSQL.",
            en: "My final degree project, which became a live product with more than 15 users managing their finances. A personal finance platform that brings together income, bills with automatic month rollover, credit cards with statements and installments, a PDF statement reader, investments (Brazilian stocks, international assets, crypto and fixed income with taxes calculated), savings goals, market research and loan and consortium simulators. It supports shared family use with view or edit permissions and is available in Portuguese, English and Spanish. I designed and built it end to end, from the Next.js front end to the NestJS and PostgreSQL back end.",
            es: "Mi Trabajo de Fin de Grado, que se convirtió en un producto en producción con más de 15 usuarios controlando sus finanzas. Plataforma de control financiero personal que reúne ingresos, cuentas con cambio automático de mes, tarjetas con resúmenes y cuotas, lector de resúmenes en PDF, inversiones (bolsa de Brasil, exterior, cripto y renta fija con impuestos calculados), metas de ahorro, estudio de mercado y simuladores de financiamiento y consorcio. Permite el uso compartido en familia con permisos de ver o editar y está disponible en portugués, inglés y español. Ideé y desarrollé el proyecto de punta a punta, desde el front-end en Next.js hasta el back-end en NestJS con PostgreSQL.",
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
