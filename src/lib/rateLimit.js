// Limite simples de envios por IP, só em memória (some ao reiniciar o servidor).
// Nada é gravado em disco ou log: atende à minimização de dados da LGPD.

const WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const MAX_HITS = 5;
const hits = new Map();

export function isRateLimited(key, now = Date.now()) {
    for (const [storedKey, entry] of hits) {
        if (now - entry.start > WINDOW_MS) hits.delete(storedKey);
    }

    const entry = hits.get(key);
    if (!entry) {
        hits.set(key, { start: now, count: 1 });
        return false;
    }
    entry.count += 1;
    return entry.count > MAX_HITS;
}
