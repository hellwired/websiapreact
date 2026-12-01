import { CONFIG } from "../config";

export type ChapterFact = {
    label: string;
    value: string;
};

export type ChapterAction = {
    label: string;
    href: string;
    external?: boolean;
    variant: "primary" | "secondary";
};

export type ScrollChapter = {
    id: string;
    shortLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    facts?: ChapterFact[];
    tags?: string[];
    actions?: ChapterAction[];
    imageAlt: string;
    imageBase: string;
    objectPosition: {
        mobile: string;
        tablet: string;
        desktop: string;
    };
    camera: {
        x: [number, number, number];
        y: [number, number, number];
        scale: [number, number, number];
    };
};

const assetBase = `${import.meta.env.BASE_URL}scroll-world`;

export const chapterCenters = [0.06, 0.28, 0.5, 0.72, 0.94] as const;

export const scrollChapters: ScrollChapter[] = [
    {
        id: "sistema",
        shortLabel: "Sistema",
        eyebrow: "01 / 05 · SIAP MISIONES",
        title: "La administración pública, conectada.",
        description: "Una infraestructura integral para organizar personas, estructuras y procesos en toda la Provincia de Misiones.",
        tags: ["Gestión integral", "Escala provincial"],
        actions: [
            {
                label: "Acceder a Mis Recibos",
                href: CONFIG.recibosUrl,
                external: true,
                variant: "primary",
            },
        ],
        imageAlt: "Edificio del SIAP en Misiones rodeado de vegetación subtropical al atardecer",
        imageBase: `${assetBase}/chapter-1`,
        objectPosition: { mobile: "72% center", tablet: "66% center", desktop: "center" },
        camera: { x: [0, -1.5, -3], y: [0, -1, -2], scale: [1.045, 1, 1.065] },
    },
    {
        id: "personas",
        shortLabel: "Personas",
        eyebrow: "02 / 05 · RECURSOS HUMANOS",
        title: "Personas dentro de una misma red.",
        description: "El SIAP integra la información y los procesos que acompañan a quienes forman parte de la Administración Pública Provincial.",
        facts: [
            { label: "Alcance", value: "Toda la provincia" },
            { label: "Enfoque", value: "Gestión humana" },
        ],
        tags: ["Personas", "Coordinación"],
        imageAlt: "Personal del SIAP trabajando en una oficina real con equipamiento administrativo",
        imageBase: `${assetBase}/chapter-2`,
        objectPosition: { mobile: "77% center", tablet: "70% center", desktop: "center" },
        camera: { x: [3, 0, -2], y: [1, 0, -2], scale: [1.08, 1.015, 1.07] },
    },
    {
        id: "pilares",
        shortLabel: "Pilares",
        eyebrow: "03 / 05 · GESTIÓN INTEGRADA",
        title: "Estructura, personas y liquidación.",
        description: "Tres dimensiones conectadas que permiten administrar puestos, recursos humanos y liquidación de haberes.",
        facts: [
            { label: "01", value: "Estructura y puestos" },
            { label: "02", value: "Recursos humanos" },
            { label: "03", value: "Liquidación" },
        ],
        tags: ["Información coordinada", "Procesos seguros"],
        imageAlt: "Infraestructura renovada de servidores y redes del SIAP organizada en racks",
        imageBase: `${assetBase}/chapter-3`,
        objectPosition: { mobile: "79% center", tablet: "70% center", desktop: "center" },
        camera: { x: [2.5, 0, -2.5], y: [2, 0, -1], scale: [1.085, 1.01, 1.075] },
    },
    {
        id: "organizacion",
        shortLabel: "Organización",
        eyebrow: "04 / 05 · COORDINACIÓN",
        title: "Una estructura que trabaja en conjunto.",
        description: "Direcciones y organismos articulados para sostener una gestión centralizada en sus normas y descentralizada en su operación.",
        facts: [
            { label: "Modelo", value: "Coordinado" },
            { label: "Operación", value: "Descentralizada" },
        ],
        tags: ["Estructura pública", "Trabajo articulado"],
        imageAlt: "Pasillo interior del SIAP que conecta sus distintas áreas de trabajo",
        imageBase: `${assetBase}/chapter-4`,
        objectPosition: { mobile: "73% center", tablet: "68% center", desktop: "center" },
        camera: { x: [1.5, 0, -1], y: [4, 0, -4], scale: [1.08, 1.015, 1.07] },
    },
    {
        id: "acceso",
        shortLabel: "Acceso",
        eyebrow: "05 / 05 · SERVICIOS",
        title: "Tu información, siempre accesible.",
        description: "Ingresá al portal de recibos o consultá los canales oficiales de atención del SIAP.",
        actions: [
            {
                label: "Acceder a Mis Recibos",
                href: CONFIG.recibosUrl,
                external: true,
                variant: "primary",
            },
            {
                label: "Ver canales de contacto",
                href: "#contacto",
                variant: "secondary",
            },
        ],
        tags: ["Portal de recibos", "Canales oficiales"],
        imageAlt: "Portal de recibos del SIAP disponible desde un puesto de trabajo institucional",
        imageBase: `${assetBase}/chapter-5`,
        objectPosition: { mobile: "76% center", tablet: "69% center", desktop: "center" },
        camera: { x: [2, 0, -1], y: [1, 0, -1], scale: [1.07, 1.01, 1.045] },
    },
];

