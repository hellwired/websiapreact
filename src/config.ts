const DEFAULTS = {
    recibosUrl: "https://sueldos.siap.misiones.gob.ar/Ingreso/",
    siapWebsiteUrl: "https://siap.misiones.gob.ar/",
    contactEmail: "contacto@siap.misiones.gob.ar",
    contactPhone: "+543764446534",
    mapsUrl: "https://maps.app.goo.gl/xXfcchbcn8mBVL3c6",
} as const;

function trustedHttpsUrl(
    value: string | undefined,
    allowedHosts: readonly string[],
    fallback: string,
) {
    if (!value) return fallback;

    try {
        const url = new URL(value);
        const hasCredentials = Boolean(url.username || url.password);

        if (url.protocol !== "https:" || hasCredentials || !allowedHosts.includes(url.hostname)) {
            return fallback;
        }

        return url.toString();
    } catch {
        return fallback;
    }
}

function trustedEmail(value: string | undefined, fallback: string) {
    if (!value || value.length > 254) return fallback;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : fallback;
}

function trustedPhone(value: string | undefined, fallback: string) {
    return value && /^\+[1-9]\d{7,14}$/.test(value) ? value : fallback;
}

export const CONFIG = {
    baseUrl: import.meta.env.BASE_URL,
    recibosUrl: trustedHttpsUrl(
        import.meta.env.VITE_RECIBOS_URL,
        ["sueldos.siap.misiones.gob.ar"],
        DEFAULTS.recibosUrl,
    ),
    siapWebsiteUrl: trustedHttpsUrl(
        import.meta.env.VITE_SIAP_WEBSITE_URL,
        ["siap.misiones.gob.ar"],
        DEFAULTS.siapWebsiteUrl,
    ),
    contactEmail: trustedEmail(import.meta.env.VITE_CONTACT_EMAIL, DEFAULTS.contactEmail),
    contactPhone: trustedPhone(import.meta.env.VITE_CONTACT_PHONE, DEFAULTS.contactPhone),
    mapsUrl: trustedHttpsUrl(
        import.meta.env.VITE_MAPS_URL,
        ["maps.app.goo.gl"],
        DEFAULTS.mapsUrl,
    ),
} as const;
