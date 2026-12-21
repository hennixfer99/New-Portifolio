import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import translations from "../../i18n/translations";

// Imagem que aparece ao compartilhar o link (LinkedIn, WhatsApp, X...).
// Gerada no build, uma por idioma, a partir da foto em src/imgs/henrique.jpg.
// Trocou a foto? A imagem de compartilhamento acompanha sozinha.

export const alt = "Henrique Ferreira Mendes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }) {
    const { lang } = await params;
    const t = translations[lang];
    const photo = await readFile(join(process.cwd(), "src/imgs/henrique.jpg"));
    const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 64,
                    padding: "0 80px",
                    background: "#1d2126",
                    color: "#e9ecef",
                }}
            >
                <img
                    src={photoSrc}
                    alt=""
                    width={360}
                    height={450}
                    style={{
                        borderRadius: 28,
                        objectFit: "cover",
                        border: "4px solid #bdb4dc",
                    }}
                />
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
                        Henrique Ferreira Mendes
                    </div>
                    <div style={{ fontSize: 40, color: "#bdb4dc", marginTop: 20 }}>
                        {t.about.role}
                    </div>
                    <div style={{ fontSize: 28, color: "#c0c7ce", marginTop: 36 }}>
                        React · Next.js · TypeScript · Node.js · Python
                    </div>
                </div>
            </div>
        ),
        { ...size },
    );
}
