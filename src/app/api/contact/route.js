import nodemailer from "nodemailer";
import { CONTACT_TO_DEFAULT, buildSubject, validateContact } from "../../../lib/contact";
import { isRateLimited } from "../../../lib/rateLimit";
import { isLanguage } from "../../../i18n/routes";

// POST /api/contact
// Recebe { email, subject, message, consent, lang, website } e envia por e-mail
// para CONTACT_TO com o assunto "[Portfolio] ...". O "Responder" do e-mail vai
// direto para o visitante. Nada é salvo: os dados só passam por aqui.

export const dynamic = "force-dynamic";

function json(body, status = 200) {
    return Response.json(body, { status });
}

function clientIp(request) {
    const forwarded = request.headers.get("x-forwarded-for");
    return forwarded?.split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
}

function transporter() {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

    const port = Number(SMTP_PORT) || 465;
    return nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
}

export async function POST(request) {
    let input;
    try {
        input = await request.json();
    } catch {
        return json({ ok: false, error: "invalid" }, 400);
    }

    // Honeypot: campo invisível que só robôs preenchem. Fingimos sucesso.
    if (input?.website) return json({ ok: true });

    const { ok, errors, value } = validateContact(input);
    if (!ok) return json({ ok: false, error: "invalid", fields: errors }, 400);

    if (isRateLimited(clientIp(request))) {
        return json({ ok: false, error: "rate" }, 429);
    }

    const mailer = transporter();
    if (!mailer) {
        console.error("[contato] SMTP não configurado (veja .env.example)");
        return json({ ok: false, error: "send" }, 503);
    }

    const lang = isLanguage(input.lang) ? input.lang : "pt";
    const from = process.env.CONTACT_FROM || process.env.SMTP_USER;

    try {
        await mailer.sendMail({
            from: `"Portfólio" <${from}>`,
            to: process.env.CONTACT_TO || CONTACT_TO_DEFAULT,
            replyTo: value.email,
            subject: buildSubject(value.subject),
            text: [
                "Nova mensagem pelo formulário de contato do portfólio.",
                "",
                `E-mail: ${value.email}`,
                `Idioma do site: ${lang}`,
                `Assunto: ${value.subject}`,
                "",
                "Mensagem:",
                value.message,
                "",
                "Para responder, use o botão Responder: vai direto para o e-mail acima.",
            ].join("\n"),
        });
    } catch (error) {
        // Só o código do erro, nunca os dados da pessoa
        console.error("[contato] falha no envio:", error?.code || "desconhecido");
        return json({ ok: false, error: "send" }, 502);
    }

    return json({ ok: true });
}
