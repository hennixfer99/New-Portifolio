"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Container from "./Styled";
import ProjectModal from "../../Components/ProjectModal/ProjectModal";
import projects from "../../data/projects";
import { useLanguage } from "../../i18n/LanguageContext";

const groups = ["fullstack", "front", "back"];

function Projects() {
    const { t, lang } = useLanguage();
    const [selected, setSelected] = useState(null);
    const closeModal = useCallback(() => setSelected(null), []);

    return (
        <Container>
            <h1 className="visually-hidden">{t.nav.projects}</h1>
            {groups.map((group) => (
                <section key={group} className="group">
                    <h2>{t.projects[group]}</h2>
                    <ul className="grid">
                        {projects
                            .filter((project) => project.category === group)
                            .map((project) => (
                                <li key={project.id}>
                                    <button
                                        type="button"
                                        className="card"
                                        onClick={() => setSelected(project)}
                                        aria-label={`${project.title[lang]}: ${t.projects.open}`}
                                    >
                                        <span className="thumb">
                                            <span className="thumb-inner">
                                                <Image
                                                    src={project.image}
                                                    alt=""
                                                    fill
                                                    sizes="(max-width: 480px) 90vw, 260px"
                                                    className={
                                                        project.imageDark ? "only-light" : undefined
                                                    }
                                                />
                                                {project.imageDark && (
                                                    <Image
                                                        src={project.imageDark}
                                                        alt=""
                                                        fill
                                                        sizes="(max-width: 480px) 90vw, 260px"
                                                        className="only-dark"
                                                    />
                                                )}
                                            </span>
                                        </span>
                                        <span className="name">
                                            {project.title[lang]}
                                        </span>
                                        <span className="stack">
                                            {project.tech.slice(0, 3).join(" · ")}
                                        </span>
                                    </button>
                                </li>
                            ))}
                    </ul>
                </section>
            ))}

            <ProjectModal project={selected} onClose={closeModal} />
        </Container>
    );
}

export default Projects;
