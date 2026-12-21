"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Overlay, Dialog } from "./Styled";
import { useLanguage } from "../../i18n/LanguageContext";

function ProjectModal({ project, onClose }) {
    const { t, lang } = useLanguage();
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!project) return undefined;

        const onKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };
        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [project, onClose]);

    if (!project) return null;

    const title = project.title[lang];

    // Portal: renderiza direto no <body>. Dentro do card, o backdrop-filter
    // prenderia o overlay "fixed" à área do card em vez da tela inteira.
    return createPortal(
        <Overlay onClick={onClose}>
            <Dialog
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <header>
                    <h2 id="project-modal-title">{title}</h2>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        className="close"
                        onClick={onClose}
                        aria-label={t.projects.close}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M6 6l12 12M18 6L6 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </header>

                <Image
                    src={project.image}
                    alt={title}
                    sizes="(max-width: 620px) 90vw, 540px"
                    className={project.imageDark ? "only-light" : undefined}
                />
                {project.imageDark && (
                    <Image
                        src={project.imageDark}
                        alt={title}
                        sizes="(max-width: 620px) 90vw, 540px"
                        className="only-dark"
                    />
                )}

                {[].concat(project.description[lang]).map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}

                <h3>{t.projects.tech}</h3>
                <ul className="tags">
                    {project.tech.map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>

                <div className="actions">
                    {project.repo && (
                        <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t.projects.repo}
                        </a>
                    )}
                    {project.deploy && (
                        <a
                            href={project.deploy}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="primary"
                        >
                            {t.projects.deploy}
                        </a>
                    )}
                </div>
            </Dialog>
        </Overlay>,
        document.body,
    );
}

export default ProjectModal;
