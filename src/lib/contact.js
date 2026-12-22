// Regras do formulário de contato, compartilhadas entre o navegador (mensagens
// de erro na hora) e o servidor (validação de verdade, nunca confie no cliente).

export const CONTACT_TO_DEFAULT = "Henriferreira99@gmail.com";
export const SUBJECT_PREFIX = "[Portfolio]";

export const LIMITS = {
    email: { max: 254 },
    subject: { min: 3, max: 120 },
    message: { min: 10, max: 5000 },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Remove quebras de linha e espaços extras (evita injeção de cabeçalho no e-mail)
function singleLine(value) {
    return String(value ?? "")
        .replace(/[\r\n\t]+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim();
}

// Retorna { ok, errors, value }. errors usa códigos (required, email, tooShort,
// tooLong, consent) que cada idioma traduz em translations.contact.errors.
export function validateContact(input = {}) {
    const value = {
        email: singleLine(input.email).toLowerCase(),
        subject: singleLine(input.subject),
        message: String(input.message ?? "").replace(/\r\n/g, "\n").trim(),
        consent: input.consent === true,
    };
    const errors = {};

    if (!value.email) errors.email = "required";
    else if (value.email.length > LIMITS.email.max || !EMAIL_PATTERN.test(value.email))
        errors.email = "email";

    if (!value.subject) errors.subject = "required";
    else if (value.subject.length < LIMITS.subject.min) errors.subject = "tooShort";
    else if (value.subject.length > LIMITS.subject.max) errors.subject = "tooLong";

    if (!value.message) errors.message = "required";
    else if (value.message.length < LIMITS.message.min) errors.message = "tooShort";
    else if (value.message.length > LIMITS.message.max) errors.message = "tooLong";

    if (!value.consent) errors.consent = "consent";

    return { ok: Object.keys(errors).length === 0, errors, value };
}

// "[Portfolio] Assunto que a pessoa digitou" (o prefixo serve de filtro no Gmail)
export function buildSubject(subject) {
    return `${SUBJECT_PREFIX} ${singleLine(subject)}`;
}
