import { SITE_URL } from "../lib/site";

// /robots.txt: libera todo o site para indexação e aponta o sitemap
export default function robots() {
    return {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
