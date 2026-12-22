"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Container from "./Styled";
import { useLanguage } from "../../i18n/LanguageContext";
import { pathFor } from "../../i18n/routes";
import { LIMITS, validateContact } from "../../lib/contact";

const EMPTY = { email: "", subject: "", message: "", consent: false, website: "" };
const FIELD_ORDER = ["email", "subject", "message", "consent"];

function Contact() {
    const { t, lang } = useLanguage();
    const c = t.contact;
    const formRef = useRef(null);
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    // idle | sending | success | error
    const [status, setStatus] = useState("idle");
    const [statusText, setStatusText] = useState("");

    function update(event) {
        const { name, type, checked, value } = event.target;
        setValues((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
        // Some o erro do campo assim que a pessoa corrige
        if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
        if (status === "success" || status === "error") setStatus("idle");
    }

    function focusFirstError(fieldErrors) {
        const first = FIELD_ORDER.find((field) => fieldErrors[field]);
        formRef.current?.elements[first]?.focus();
    }

    async function submit(event) {
        event.preventDefault();
        if (status === "sending") return;

        const result = validateContact(values);
        if (!result.ok) {
            setErrors(result.errors);
            setStatus("error");
            setStatusText(c.errors.form);
            focusFirstError(result.errors);
            return;
        }

        setStatus("sending");
        setStatusText(c.sending);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...values, lang }),
            });
            const data = await response.json().catch(() => ({}));

            if (response.ok && data.ok) {
                setValues(EMPTY);
                setErrors({});
                setStatus("success");
                setStatusText(c.success);
                return;
            }

            if (data.fields) {
                setErrors(data.fields);
                focusFirstError(data.fields);
            }
            setStatus("error");
            setStatusText(
                data.error === "rate"
                    ? c.errors.rate
                    : data.error === "invalid"
                      ? c.errors.form
                      : c.errors.send,
            );
        } catch {
            setStatus("error");
            setStatusText(c.errors.send);
        }
    }

    // Props comuns de acessibilidade para cada campo
    function a11y(name) {
        return {
            id: `contact-${name}`,
            name,
            "aria-invalid": errors[name] ? true : undefined,
            "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
        };
    }

    function fieldError(name) {
        if (!errors[name]) return null;
        return (
            <p className="field-error" id={`contact-${name}-error`}>
                {c.errors[errors[name]]}
            </p>
        );
    }

    const sending = status === "sending";

    return (
        <Container>
            <h1>{c.title}</h1>
            <p className="intro">{c.intro}</p>

            <form ref={formRef} onSubmit={submit} noValidate>
                <div className="field">
                    <label htmlFor="contact-email">
                        {c.email} <span className="req">({c.required})</span>
                    </label>
                    <input
                        {...a11y("email")}
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        maxLength={LIMITS.email.max}
                        value={values.email}
                        onChange={update}
                    />
                    {fieldError("email")}
                </div>

                <div className="field">
                    <label htmlFor="contact-subject">
                        {c.subject} <span className="req">({c.required})</span>
                    </label>
                    <input
                        {...a11y("subject")}
                        type="text"
                        required
                        maxLength={LIMITS.subject.max}
                        value={values.subject}
                        onChange={update}
                    />
                    {fieldError("subject")}
                </div>

                <div className="field">
                    <label htmlFor="contact-message">
                        {c.message} <span className="req">({c.required})</span>
                    </label>
                    <textarea
                        {...a11y("message")}
                        rows={7}
                        required
                        maxLength={LIMITS.message.max}
                        value={values.message}
                        onChange={update}
                    />
                    <span className="counter" aria-hidden="true">
                        {values.message.length}/{LIMITS.message.max}
                    </span>
                    {fieldError("message")}
                </div>

                {/* Honeypot: invisível para pessoas, robôs preenchem e são ignorados */}
                <div className="honeypot" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={update}
                    />
                </div>

                <div className="field consent">
                    <input
                        {...a11y("consent")}
                        type="checkbox"
                        required
                        checked={values.consent}
                        onChange={update}
                    />
                    <label htmlFor="contact-consent">
                        {c.consentBefore}
                        <Link href={pathFor(lang, "privacy")}>{c.consentLink}</Link>
                        {c.consentAfter}
                    </label>
                    {fieldError("consent")}
                </div>

                <button type="submit" disabled={sending} aria-disabled={sending}>
                    {sending ? c.sending : c.send}
                </button>

                <p className={`status ${status}`} role="status" aria-live="polite">
                    {status === "idle" ? "" : statusText}
                </p>
            </form>
        </Container>
    );
}

export default Contact;
