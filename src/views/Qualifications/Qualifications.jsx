"use client";

import Container from "./Styled";
import Carousel from "../../Components/Carousel/Carousel";
import certificates from "../../data/certificates";
import { useLanguage } from "../../i18n/LanguageContext";

// O carrossel funciona em qualquer tela (arrastar no celular).
function Qualifications() {
    const { t, lang } = useLanguage();

    const items = certificates.map((certificate) => ({
        key: certificate.id,
        img: certificate.image,
        title: certificate.title,
        description: certificate.description[lang],
    }));

    return (
        <Container>
            <h1>{t.qualifications.title}</h1>
            <Carousel items={items} labels={t.qualifications} />
        </Container>
    );
}

export default Qualifications;
