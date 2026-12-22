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
                contact: {
                    title: "Contato",
                    description:
                        "Fale com Henrique Ferreira Mendes, desenvolvedor Full Stack: propostas de trabalho, projetos e parcerias. Envie sua mensagem pelo formulário.",
                },
                privacy: {
                    title: "Política de Privacidade",
                    description:
                        "Como o portfólio de Henrique Ferreira Mendes trata seus dados: formulário de contato, cookies funcionais e seus direitos pela LGPD.",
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
            contact: "Contato",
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
        contact: {
            title: "Contato",
            intro: "Tem uma proposta, um projeto ou uma dúvida? Mande uma mensagem que eu respondo no seu e-mail.",
            email: "Seu e-mail",
            subject: "Assunto",
            message: "Mensagem",
            required: "obrigatório",
            consentBefore: "Concordo em enviar meu e-mail e minha mensagem para que Henrique possa me responder, conforme a ",
            consentLink: "Política de Privacidade",
            consentAfter: ".",
            send: "Enviar mensagem",
            sending: "Enviando...",
            success: "Mensagem enviada! Vou responder no seu e-mail assim que possível.",
            errors: {
                required: "Preencha este campo.",
                email: "Informe um e-mail válido, como nome@exemplo.com.",
                tooShort: "Texto muito curto.",
                tooLong: "Texto muito longo.",
                consent: "Marque a caixa para concordar com o envio.",
                form: "Confira os campos destacados.",
                rate: "Muitas mensagens em pouco tempo. Tente de novo em alguns minutos.",
                send: "Não foi possível enviar agora. Tente de novo mais tarde ou escreva para Henriferreira99@gmail.com.",
            },
        },
        privacy: {
            title: "Política de Privacidade",
            updated: "Última atualização: 22 de dezembro de 2026",
            sections: [
                {
                    title: "Quem é o responsável",
                    text: [
                        "Este site é o portfólio pessoal de Henrique Ferreira Mendes, controlador dos dados aqui descritos. Para qualquer assunto sobre privacidade, escreva para Henriferreira99@gmail.com.",
                    ],
                },
                {
                    title: "Quais dados são coletados",
                    text: [
                        "Só coletamos dados quando você usa o formulário de contato: o seu e-mail, o assunto e a mensagem que você escrever. Não pedimos nome, telefone nem qualquer outro dado.",
                        "O site não usa ferramentas de análise, pixels de publicidade nem cookies de rastreamento.",
                    ],
                },
                {
                    title: "Para que os dados são usados",
                    text: [
                        "Os dados do formulário servem apenas para ler e responder ao seu contato. A base legal é o seu consentimento (art. 7º, I, da LGPD), dado ao marcar a caixa de concordância antes de enviar.",
                    ],
                },
                {
                    title: "Onde os dados ficam e por quanto tempo",
                    text: [
                        "A mensagem é enviada por e-mail para a caixa de Henrique (Gmail, serviço do Google) e não é gravada em banco de dados no site. Ela fica guardada no e-mail enquanto for útil para a conversa e é apagada quando você pedir.",
                        "Para evitar abuso, o servidor guarda o endereço IP de quem envia o formulário por até 10 minutos, apenas na memória, para limitar o número de envios. A hospedagem pode manter registros técnicos de acesso por questões de segurança.",
                    ],
                },
                {
                    title: "Cookies e armazenamento no navegador",
                    text: [
                        "Usamos apenas armazenamento funcional, que não precisa de consentimento: o cookie NEXT_LOCALE guarda o idioma escolhido por até 1 ano, e o localStorage guarda a preferência de tema claro ou escuro. Nenhum dos dois identifica você ou é compartilhado.",
                    ],
                },
                {
                    title: "Seus direitos",
                    text: [
                        "Pela LGPD (art. 18), você pode pedir a confirmação de que tratamos seus dados, acesso, correção, exclusão e a revogação do consentimento a qualquer momento. Basta escrever para Henriferreira99@gmail.com.",
                    ],
                },
            ],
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
                contact: {
                    title: "Contact",
                    description:
                        "Get in touch with Henrique Ferreira Mendes, Full Stack developer, about job offers, projects and partnerships. Send your message through the form.",
                },
                privacy: {
                    title: "Privacy Policy",
                    description:
                        "How Henrique Ferreira Mendes's portfolio handles your data: contact form, functional cookies and your rights under Brazil's LGPD.",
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
            contact: "Contact",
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
        contact: {
            title: "Contact",
            intro: "Have an offer, a project or a question? Send me a message and I'll reply to your email.",
            email: "Your email",
            subject: "Subject",
            message: "Message",
            required: "required",
            consentBefore: "I agree to send my email address and message so Henrique can reply to me, as described in the ",
            consentLink: "Privacy Policy",
            consentAfter: ".",
            send: "Send message",
            sending: "Sending...",
            success: "Message sent! I'll reply to your email as soon as possible.",
            errors: {
                required: "Please fill in this field.",
                email: "Enter a valid email address, like name@example.com.",
                tooShort: "This text is too short.",
                tooLong: "This text is too long.",
                consent: "Tick the box to agree to send your message.",
                form: "Please check the highlighted fields.",
                rate: "Too many messages in a short time. Please try again in a few minutes.",
                send: "Your message couldn't be sent right now. Try again later or write to Henriferreira99@gmail.com.",
            },
        },
        privacy: {
            title: "Privacy Policy",
            updated: "Last updated: December 22, 2026",
            sections: [
                {
                    title: "Who is responsible",
                    text: [
                        "This website is the personal portfolio of Henrique Ferreira Mendes, the controller of the data described here. For any privacy matter, write to Henriferreira99@gmail.com.",
                    ],
                },
                {
                    title: "What data is collected",
                    text: [
                        "Data is only collected when you use the contact form: your email address, the subject and the message you write. We do not ask for your name, phone number or any other data.",
                        "The site does not use analytics tools, advertising pixels or tracking cookies.",
                    ],
                },
                {
                    title: "How the data is used",
                    text: [
                        "Contact form data is used only to read and reply to your message. The legal basis is your consent (article 7, I, of Brazil's LGPD), given by ticking the consent box before sending.",
                    ],
                },
                {
                    title: "Where the data is kept and for how long",
                    text: [
                        "Your message is sent by email to Henrique's inbox (Gmail, a Google service) and is not stored in a database on this site. It stays in the inbox while it is useful for the conversation and is deleted whenever you ask.",
                        "To prevent abuse, the server keeps the IP address of whoever submits the form for up to 10 minutes, in memory only, to limit the number of submissions. The hosting provider may keep technical access logs for security reasons.",
                    ],
                },
                {
                    title: "Cookies and browser storage",
                    text: [
                        "We only use functional storage, which does not require consent: the NEXT_LOCALE cookie remembers your chosen language for up to 1 year, and localStorage remembers your light or dark theme preference. Neither identifies you or is shared.",
                    ],
                },
                {
                    title: "Your rights",
                    text: [
                        "Under the LGPD (article 18), you can ask for confirmation that we process your data, access, correction, deletion and withdrawal of consent at any time. Just write to Henriferreira99@gmail.com.",
                    ],
                },
            ],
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
                contact: {
                    title: "Contacto",
                    description:
                        "Habla con Henrique Ferreira Mendes, desarrollador Full Stack: propuestas de trabajo, proyectos y alianzas. Envía tu mensaje por el formulario.",
                },
                privacy: {
                    title: "Política de Privacidad",
                    description:
                        "Cómo el portafolio de Henrique Ferreira Mendes trata tus datos: formulario de contacto, cookies funcionales y tus derechos según la LGPD.",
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
            contact: "Contacto",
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
        contact: {
            title: "Contacto",
            intro: "¿Tienes una propuesta, un proyecto o una duda? Envíame un mensaje y te respondo por correo.",
            email: "Tu correo electrónico",
            subject: "Asunto",
            message: "Mensaje",
            required: "obligatorio",
            consentBefore: "Acepto enviar mi correo y mi mensaje para que Henrique pueda responderme, según la ",
            consentLink: "Política de Privacidad",
            consentAfter: ".",
            send: "Enviar mensaje",
            sending: "Enviando...",
            success: "¡Mensaje enviado! Te responderé por correo lo antes posible.",
            errors: {
                required: "Completa este campo.",
                email: "Ingresa un correo válido, como nombre@ejemplo.com.",
                tooShort: "El texto es muy corto.",
                tooLong: "El texto es muy largo.",
                consent: "Marca la casilla para aceptar el envío.",
                form: "Revisa los campos marcados.",
                rate: "Demasiados mensajes en poco tiempo. Intenta de nuevo en unos minutos.",
                send: "No se pudo enviar ahora. Intenta más tarde o escribe a Henriferreira99@gmail.com.",
            },
        },
        privacy: {
            title: "Política de Privacidad",
            updated: "Última actualización: 22 de diciembre de 2026",
            sections: [
                {
                    title: "Quién es el responsable",
                    text: [
                        "Este sitio es el portafolio personal de Henrique Ferreira Mendes, responsable de los datos aquí descritos. Para cualquier asunto de privacidad, escribe a Henriferreira99@gmail.com.",
                    ],
                },
                {
                    title: "Qué datos se recopilan",
                    text: [
                        "Solo se recopilan datos cuando usas el formulario de contacto: tu correo electrónico, el asunto y el mensaje que escribas. No pedimos nombre, teléfono ni ningún otro dato.",
                        "El sitio no usa herramientas de análisis, píxeles publicitarios ni cookies de seguimiento.",
                    ],
                },
                {
                    title: "Para qué se usan los datos",
                    text: [
                        "Los datos del formulario se usan solo para leer y responder tu mensaje. La base legal es tu consentimiento (art. 7, I, de la LGPD de Brasil), otorgado al marcar la casilla de aceptación antes de enviar.",
                    ],
                },
                {
                    title: "Dónde se guardan los datos y por cuánto tiempo",
                    text: [
                        "El mensaje se envía por correo a la bandeja de Henrique (Gmail, servicio de Google) y no se guarda en una base de datos del sitio. Permanece en el correo mientras sea útil para la conversación y se elimina cuando lo pidas.",
                        "Para evitar abusos, el servidor guarda la dirección IP de quien envía el formulario por hasta 10 minutos, solo en memoria, para limitar la cantidad de envíos. El proveedor de alojamiento puede mantener registros técnicos de acceso por seguridad.",
                    ],
                },
                {
                    title: "Cookies y almacenamiento en el navegador",
                    text: [
                        "Solo usamos almacenamiento funcional, que no requiere consentimiento: la cookie NEXT_LOCALE guarda el idioma elegido por hasta 1 año, y el localStorage guarda la preferencia de tema claro u oscuro. Ninguno de los dos te identifica ni se comparte.",
                    ],
                },
                {
                    title: "Tus derechos",
                    text: [
                        "Según la LGPD (art. 18), puedes pedir la confirmación de que tratamos tus datos, acceso, corrección, eliminación y la revocación del consentimiento en cualquier momento. Solo escribe a Henriferreira99@gmail.com.",
                    ],
                },
            ],
        },
    },
};

export default translations;
