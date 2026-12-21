import translations, { SUPPORTED_LANGUAGES } from "./translations";
import { SECTIONS, SLUGS, pathFor, parsePath } from "./routes";
import projects from "../data/projects";
import certificates from "../data/certificates";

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

test("toda página tem slug em todos os idiomas e a rota ida e volta bate", () => {
    SUPPORTED_LANGUAGES.forEach((lang) => {
        SECTIONS.forEach((section) => {
            expect(typeof SLUGS[lang][section]).toBe("string");
            expect(parsePath(pathFor(lang, section))).toEqual({ lang, section });
        });
    });
});
