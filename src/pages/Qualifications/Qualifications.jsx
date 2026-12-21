import Container from "./Styled";
import Carousel from "../../Components/Carousel/Carousel";
import certificates from "../../data/certificates";
import { useLanguage } from "../../i18n/LanguageContext";

// O carrossel agora funciona em qualquer tela (arrastar no celular),
// então saiu a versão separada com lista + modal só para mobile.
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
