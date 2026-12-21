"use client";

import Image from "next/image";
import Container from "./Styled";
import photo from "../../imgs/henrique.jpg";
import technologies from "../../data/technologies";
import { useLanguage } from "../../i18n/LanguageContext";

function Homepage() {
    const { t } = useLanguage();

    return (
        <Container>
            <div className="intro">
                <div className="profile">
                    <Image
                        className="photo"
                        src={photo}
                        alt={t.about.photoAlt}
                        sizes="(max-width: 480px) 180px, (max-width: 860px) 220px, 280px"
                        placeholder="blur"
                        priority
                    />
                    <h1>Henrique Ferreira Mendes</h1>
                    <p className="role">{t.about.role}</p>
                </div>

                <div className="about">
                    <h2>{t.about.title}</h2>
                    {t.about.text.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </div>

            <section className="skills" aria-labelledby="skills-title">
                <h2 id="skills-title">{t.about.skills}</h2>
                <ul className="tech-grid">
                    {technologies.map((tech) => (
                        <li key={tech.name}>
                            <a
                                href={tech.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image src={tech.img} alt="" width={44} height={44} />
                                <span>{tech.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </Container>
    );
}

export default Homepage;
