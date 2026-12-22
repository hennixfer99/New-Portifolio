import { LIMITS, buildSubject, validateContact } from "./contact";
import { isRateLimited } from "./rateLimit";
import translations, { SUPPORTED_LANGUAGES } from "../i18n/translations";

const valid = {
    email: "Pessoa@Exemplo.com ",
    subject: "Proposta de vaga",
    message: "Olá, gostaria de conversar sobre uma vaga.",
    consent: true,
};

test("aceita um contato válido e normaliza o e-mail", () => {
    const { ok, value } = validateContact(valid);
    expect(ok).toBe(true);
    expect(value.email).toBe("pessoa@exemplo.com");
});

test("aponta cada campo inválido com um código traduzível", () => {
    const { ok, errors } = validateContact({
        email: "sem-arroba",
        subject: "",
        message: "curta",
        consent: false,
    });
    expect(ok).toBe(false);
    expect(errors).toEqual({
        email: "email",
        subject: "required",
        message: "tooShort",
        consent: "consent",
    });
    expect(validateContact({ ...valid, message: "x".repeat(LIMITS.message.max + 1) }).errors.message).toBe(
        "tooLong",
    );
});

test("todo código de erro tem tradução nos 3 idiomas", () => {
    ["required", "email", "tooShort", "tooLong", "consent", "form", "rate", "send"].forEach((code) => {
        SUPPORTED_LANGUAGES.forEach((lang) => {
            expect(translations[lang].contact.errors[code]).toBeTruthy();
        });
    });
});

test("assunto recebe o prefixo [Portfolio] e não aceita quebra de linha", () => {
    expect(buildSubject("Proposta de vaga")).toBe("[Portfolio] Proposta de vaga");
    expect(buildSubject("Oi\r\nBcc: intruso@x.com")).toBe("[Portfolio] Oi Bcc: intruso@x.com");
});

test("limita a 5 envios por IP a cada 10 minutos", () => {
    const now = 1_000_000;
    const results = Array.from({ length: 6 }, () => isRateLimited("1.2.3.4", now));
    expect(results).toEqual([false, false, false, false, false, true]);
    expect(isRateLimited("1.2.3.4", now + 10 * 60 * 1000 + 1)).toBe(false);
});
