// Todos os textos da interface, por idioma.
// Para adicionar um idioma novo: copie o bloco "pt", traduza e inclua a sigla em SUPPORTED_LANGUAGES.

export const SUPPORTED_LANGUAGES = ["pt", "en", "es"];

export const LANGUAGE_NAMES = {
    pt: "Português",
    en: "English",
    es: "Español",
};

const translations = {
    pt: {
        htmlLang: "pt-BR",
        meta: {
            title: "Henrique Ferreira Mendes | Desenvolvedor Full Stack",
            description:
                "Portfólio de Henrique Ferreira Mendes, desenvolvedor Full Stack com React, Next.js, TypeScript, Node.js e Python.",
            ogLocale: "pt_BR",
            pages: {
                about: {
                    title: "Henrique Ferreira Mendes | Desenvolvedor Full Stack",
                    description:
                        "Portfólio de Henrique Ferreira Mendes, desenvolvedor Full Stack com React, Next.js, TypeScript, Node.js e Python.",
                },
                projects: {
                    title: "Projetos",
                    description:
                        "Projetos de Henrique Ferreira Mendes, como o Finanberty (controle financeiro com Next.js, NestJS e PostgreSQL), e outros com React, Node.js, Python e Django.",
                },
                certificates: {
                    title: "Certificados",
                    description:
                        "Certificados de Henrique Ferreira Mendes: Desenvolvimento Web Full Stack (Kenzie Academy), Google AI Essentials e Cisco Network Defense.",
                },
            },
        },
        notFound: {
            title: "Página não encontrada",
            text: "O endereço que você tentou acessar não existe ou mudou de lugar.",
            back: "Voltar para o início",
        },
        nav: {
            about: "Sobre",
            projects: "Projetos",
            qualifications: "Qualificações",
            home: "Ir para a página Sobre",
            menu: "Menu",
            menuOpen: "Abrir menu",
            menuClose: "Fechar menu",
            language: "Idioma",
            github: "Meus repositórios no GitHub",
            linkedin: "Meu perfil no LinkedIn",
        },
        theme: {
            toLight: "Ativar modo claro",
            toDark: "Ativar modo escuro",
        },
        about: {
            title: "Sobre mim",
            role: "Desenvolvedor Full Stack",
            photoAlt: "Foto de Henrique Ferreira Mendes",
            text: [
                "Sou Desenvolvedor de Sistemas Pleno na Sapoti Logística Integrada, formado em Sistemas para Internet pela Fatec Rubens Lara e em Desenvolvimento Web Full Stack pela Kenzie Academy Brasil.",
                "No dia a dia trabalho com React, Next.js e TypeScript no front-end e com Node.js e Python no back-end, construindo sistemas ERP, leitura de documentos com OCR e IA, bots de automação e aplicações web e mobile.",
                "Comecei na programação criando jogos no tempo livre, e até hoje o que mais me motiva é pegar uma ideia e construir do zero. Minha graduação em Ciência da Computação está pausada, com planos de concluí-la.",
            ],
            skills: "Competências",
        },
        projects: {
            fullstack: "Projetos Full Stack",
            front: "Projetos de Front-end",
            back: "Projetos de Back-end",
            tech: "Tecnologias utilizadas",
            repo: "Repositório",
            deploy: "Ver online",
            open: "Ver detalhes do projeto",
            close: "Fechar",
        },
        qualifications: {
            title: "Certificados",
            prev: "Certificado anterior",
            next: "Próximo certificado",
            goTo: (n) => `Ir para o certificado ${n}`,
        },
    },

    en: {
        htmlLang: "en",
        meta: {
            title: "Henrique Ferreira Mendes | Full Stack Developer",
            description:
                "Portfolio of Henrique Ferreira Mendes, a Full Stack developer working with React, Next.js, TypeScript, Node.js and Python.",
            ogLocale: "en_US",
            pages: {
                about: {
                    title: "Henrique Ferreira Mendes | Full Stack Developer",
                    description:
                        "Portfolio of Henrique Ferreira Mendes, a Full Stack developer working with React, Next.js, TypeScript, Node.js and Python.",
                },
                projects: {
                    title: "Projects",
                    description:
                        "Projects by Henrique Ferreira Mendes, including Finanberty (personal finance app with Next.js, NestJS and PostgreSQL) and others with React, Node.js, Python and Django.",
                },
                certificates: {
                    title: "Certificates",
                    description:
                        "Certificates earned by Henrique Ferreira Mendes: Full Stack Web Development (Kenzie Academy), Google AI Essentials and Cisco Network Defense.",
                },
            },
        },
        notFound: {
            title: "Page not found",
            text: "The page you tried to open doesn't exist or has moved.",
            back: "Back to home",
        },
        nav: {
            about: "About",
            projects: "Projects",
            qualifications: "Certificates",
            home: "Go to the About page",
            menu: "Menu",
            menuOpen: "Open menu",
            menuClose: "Close menu",
            language: "Language",
            github: "My repositories on GitHub",
            linkedin: "My LinkedIn profile",
        },
        theme: {
            toLight: "Switch to light mode",
            toDark: "Switch to dark mode",
        },
        about: {
            title: "About me",
            role: "Full Stack Developer",
            photoAlt: "Photo of Henrique Ferreira Mendes",
            text: [
                "I'm a Mid-level Systems Developer at Sapoti Logística Integrada, with a degree in Internet Systems from Fatec Rubens Lara and a Full Stack Web Development program from Kenzie Academy Brasil.",
                "Day to day I work with React, Next.js and TypeScript on the front-end and with Node.js and Python on the back-end, building ERP systems, AI-powered document OCR, automation bots and web and mobile applications.",
                "I got into programming by building games in my free time, and what still drives me most is taking an idea and building it from scratch. My Computer Science degree is currently on hold, and I plan to finish it.",
            ],
            skills: "Skills",
        },
        projects: {
            fullstack: "Full-stack projects",
            front: "Front-end projects",
            back: "Back-end projects",
            tech: "Technologies used",
            repo: "Repository",
            deploy: "Live demo",
            open: "See project details",
            close: "Close",
        },
        qualifications: {
            title: "Certificates",
            prev: "Previous certificate",
            next: "Next certificate",
            goTo: (n) => `Go to certificate ${n}`,
        },
    },

    es: {
        htmlLang: "es",
        meta: {
            title: "Henrique Ferreira Mendes | Desarrollador Full Stack",
            description:
                "Portafolio de Henrique Ferreira Mendes, desarrollador Full Stack con React, Next.js, TypeScript, Node.js y Python.",
            ogLocale: "es_ES",
            pages: {
                about: {
                    title: "Henrique Ferreira Mendes | Desarrollador Full Stack",
                    description:
                        "Portafolio de Henrique Ferreira Mendes, desarrollador Full Stack con React, Next.js, TypeScript, Node.js y Python.",
                },
                projects: {
                    title: "Proyectos",
                    description:
                        "Proyectos de Henrique Ferreira Mendes, como Finanberty (control financiero con Next.js, NestJS y PostgreSQL), y otros con React, Node.js, Python y Django.",
                },
                certificates: {
                    title: "Certificados",
                    description:
                        "Certificados de Henrique Ferreira Mendes: Desarrollo Web Full Stack (Kenzie Academy), Google AI Essentials y Cisco Network Defense.",
                },
            },
        },
        notFound: {
            title: "Página no encontrada",
            text: "La dirección que intentaste abrir no existe o cambió de lugar.",
            back: "Volver al inicio",
        },
        nav: {
            about: "Sobre mí",
            projects: "Proyectos",
            qualifications: "Certificados",
            home: "Ir a la página Sobre mí",
            menu: "Menú",
            menuOpen: "Abrir menú",
            menuClose: "Cerrar menú",
            language: "Idioma",
            github: "Mis repositorios en GitHub",
            linkedin: "Mi perfil de LinkedIn",
        },
        theme: {
            toLight: "Activar modo claro",
            toDark: "Activar modo oscuro",
        },
        about: {
            title: "Sobre mí",
            role: "Desarrollador Full Stack",
            photoAlt: "Foto de Henrique Ferreira Mendes",
            text: [
                "Soy Desarrollador de Sistemas en Sapoti Logística Integrada, graduado en Sistemas para Internet por la Fatec Rubens Lara y en Desarrollo Web Full Stack por Kenzie Academy Brasil.",
                "En el día a día trabajo con React, Next.js y TypeScript en el front-end y con Node.js y Python en el back-end, desarrollando sistemas ERP, lectura de documentos con OCR e IA, bots de automatización y aplicaciones web y móviles.",
                "Empecé en la programación creando juegos en mi tiempo libre, y lo que más me sigue motivando es tomar una idea y construirla desde cero. Mi carrera de Ciencias de la Computación está en pausa y planeo terminarla.",
            ],
            skills: "Habilidades",
        },
        projects: {
            fullstack: "Proyectos Full Stack",
            front: "Proyectos de Front-end",
            back: "Proyectos de Back-end",
            tech: "Tecnologías utilizadas",
            repo: "Repositorio",
            deploy: "Ver en línea",
            open: "Ver detalles del proyecto",
            close: "Cerrar",
        },
        qualifications: {
            title: "Certificados",
            prev: "Certificado anterior",
            next: "Siguiente certificado",
            goTo: (n) => `Ir al certificado ${n}`,
        },
    },
};

export default translations;
