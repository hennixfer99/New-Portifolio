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
                    <img
                        className="photo"
                        src={photo}
                        alt={t.about.photoAlt}
                        width="560"
                        height="700"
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
                                <img src={tech.img} alt="" loading="lazy" />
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
