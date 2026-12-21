// Ao trocar de idioma, o Next remonta o layout [lang] inteiro (é ele que
// renderiza o <html lang>). Este sinalizador vive no módulo, que sobrevive à
// navegação, e avisa o AppShell que a montagem veio de uma troca de idioma,
// para ele fazer a entrada suave em vez de um "pisca".
let pending = false;

export function markLanguageSwitch() {
    pending = true;
}

export function consumeLanguageSwitch() {
    const wasPending = pending;
    pending = false;
    return wasPending;
}
