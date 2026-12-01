export interface NewsItem {
    id: number
    title: string
    date: string
    category: string
    snippet: string
}

export const newsData: NewsItem[] = [
    {
        id: 1,
        title: "Cronograma de Pagos - Sector Docente",
        date: "Acreditación desde el día Jueves 15",
        category: "Haberes",
        snippet: "Se informa que ya se encuentran disponibles los recibos de sueldo para el personal docente correspondiente a las liquidaciones suplementarias.",
    },
    {
        id: 2,
        title: "Actualización de Legajos Digitales",
        date: "Nuevo procedimiento a partir de Marzo",
        category: "Administrativo",
        snippet: "Nueva normativa para la carga de títulos y capacitaciones. Ahora el trámite se realiza de forma 100% online a través del portal de autogestión del SIAP.",
    },
    {
        id: 3,
        title: "Cronograma de Pagos - Administración Central",
        date: "Acreditación Jueves 30",
        category: "Haberes",
        snippet: "El Ministerio de Hacienda comunica el cronograma de pago de sueldos para los empleados de la Administración Pública Provincial.",
    }
]