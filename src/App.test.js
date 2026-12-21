import translations, { SUPPORTED_LANGUAGES } from "./i18n/translations";
import projects from "./data/projects";
import certificates from "./data/certificates";

// Garante que nenhum idioma ficou com texto faltando
function shape(value) {
    if (Array.isArray(value)) return `array(${value.length})`;
    if (typeof value === "function") return "function";
    if (value && typeof value === "object") {
        return Object.keys(value)
            .sort()
            .reduce((acc, key) => ({ ...acc, [key]: shape(value[key]) }), {});
    }
    return typeof value;
}

test("todos os idiomas têm as mesmas chaves de tradução", () => {
    const base = shape(translations.pt);
    SUPPORTED_LANGUAGES.forEach((lang) => {
        expect(shape(translations[lang])).toEqual(base);
    });
});

test("projetos e certificados têm texto em todos os idiomas", () => {
    projects.forEach((project) => {
        SUPPORTED_LANGUAGES.forEach((lang) => {
            expect(project.title[lang]).toBeTruthy();
            expect(project.description[lang]).toBeTruthy();
        });
    });
    certificates.forEach((certificate) => {
        SUPPORTED_LANGUAGES.forEach((lang) => {
            expect(certificate.description[lang]).toBeTruthy();
        });
    });
});
