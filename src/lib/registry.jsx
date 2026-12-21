"use client";

import { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";

// Coleta o CSS dos styled-components durante a renderização no servidor e
// injeta no <head>. Sem isso a página chegaria sem estilo e "piscaria".
export default function StyledComponentsRegistry({ children }) {
    const [sheet] = useState(() => new ServerStyleSheet());

    useServerInsertedHTML(() => {
        const styles = sheet.getStyleElement();
        sheet.instance.clearTag();
        return <>{styles}</>;
    });

    if (typeof window !== "undefined") return <>{children}</>;

    return (
        <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>
    );
}
