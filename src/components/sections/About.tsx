import { motion } from "framer-motion";
import { ArrowDown, Banknote, Building2, ClipboardCheck, Database, FileCheck, FileText, HeartPulse, Landmark, Layers, Network, Share2, UserCog, Users } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};


const pillars = [
    {
        number: "01",
        icon: Network,
        title: "Estructura y Puestos",
        description: "Administración de Unidades y Estructuras Organizativas del sector público.",
        iconBg: "bg-brand-primary/10",
        iconColor: "text-brand-primary dark:text-brand-accent",
    },
    {
        number: "02",
        icon: Users,
        title: "Recursos Humanos",
        description: "Gestión integral de las personas en la administración pública.",
        iconBg: "bg-brand-secondary/10",
        iconColor: "text-brand-secondary dark:text-blue-400",
    },
    {
        number: "03",
        icon: FileText,
        title: "Liquidación",
        description: "Procesamiento eficiente de la Liquidación de Haberes.",
        iconBg: "bg-brand-accent/10",
        iconColor: "text-brand-accent",
    },
];

const directions = [
    {
        title: "Dirección de Desarrollo de Personal",
        icon: Users,
        borderColor: "border-blue-400 dark:border-blue-500",
        iconBg: "bg-blue-100 dark:bg-blue-500/20",
        iconColor: "text-blue-600 dark:text-blue-400",
        textColor: "text-blue-800 dark:text-blue-300",
    },
    {
        title: "Dirección de Sistemas e Información de Personal",
        icon: Database,
        borderColor: "border-green-500 dark:border-green-500",
        iconBg: "bg-green-100 dark:bg-green-500/20",
        iconColor: "text-green-600 dark:text-green-400",
        textColor: "text-green-800 dark:text-green-300",
    },
    {
        title: "Dirección de Coordinación y Seguimiento",
        icon: ClipboardCheck,
        borderColor: "border-purple-500 dark:border-purple-500",
        iconBg: "bg-purple-100 dark:bg-purple-500/20",
        iconColor: "text-purple-600 dark:text-purple-400",
        textColor: "text-purple-800 dark:text-purple-300",
    },
    {
        title: "Dirección de Función Pública",
        icon: Landmark,
        borderColor: "border-orange-400 dark:border-orange-400",
        iconBg: "bg-orange-100 dark:bg-orange-400/20",
        iconColor: "text-orange-600 dark:text-orange-400",
        textColor: "text-orange-700 dark:text-orange-300",
    },
    {
        title: "Dirección de Administración de Personal",
        icon: UserCog,
        borderColor: "border-pink-400 dark:border-pink-400",
        iconBg: "bg-pink-100 dark:bg-pink-400/20",
        iconColor: "text-pink-600 dark:text-pink-400",
        textColor: "text-pink-700 dark:text-pink-300",
    },
    {
        title: "Dirección de Reconocimientos Médicos",
        icon: HeartPulse,
        borderColor: "border-teal-400 dark:border-teal-400",
        iconBg: "bg-teal-100 dark:bg-teal-400/20",
        iconColor: "text-teal-600 dark:text-teal-400",
        textColor: "text-teal-700 dark:text-teal-300",
    },
];

const managedItems = [
    { label: "Administración de personal", icon: Users },
    { label: "Estructura y procedimientos", icon: Layers },
    { label: "Licencias", icon: FileCheck },
    { label: "Liquidación de haberes", icon: Banknote },
    { label: "Coordinación de sectores intervinientes", icon: Share2 },
];

export function About() {
    return (
        <section id="nosotros" className="relative py-24 bg-white dark:bg-slate-950">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <span className="inline-block mb-4 rounded-full bg-brand-primary/10 dark:bg-brand-primary/20 px-4 py-1.5 text-sm font-semibold text-brand-primary dark:text-brand-accent border border-brand-primary/20 dark:border-brand-primary/30">
                        Quiénes Somos
                    </span>
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        ¿Qué es el{" "}
                        <span className="text-brand-accent">
                            SIAP
                        </span>
                        ?
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        El SIAP no es solo un sistema liquidador de sueldos; es un sistema INTEGRAL. Va más allá de la mera cuestión numérica o de costos, centrándose también en el análisis cualitativo del personal de la administración.
                    </p>
                    <div className="mt-6 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className="space-y-8"
                >
                    {/* Intro Card */}
                    <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        whileHover={{ y: -5, scale: 1.01 }}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl border-l-4 border-l-brand-primary border-y border-r border-slate-200 dark:border-slate-800 transition-shadow duration-300"
                    >
                        <div className="md:col-span-3 space-y-4">
                            <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                                El propósito es claro: <strong>vincular y articular a todos los organismos públicos</strong> en una red integrada, promoviendo una centralización normativa y, al mismo tiempo, una descentralización operativa.
                            </p>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                Esto fortalece a todas las entidades participantes y optimiza la gestión en cada nivel del sector público.
                            </p>
                        </div>
                        <div className="md:col-span-2 flex justify-center">
                            <div className="relative w-full max-w-xs rounded-2xl overflow-hidden shadow-lg border border-brand-primary/20 dark:border-brand-primary/30 ring-4 ring-brand-primary/10 dark:ring-brand-accent/10">
                                <picture>
                                    <source
                                        srcSet={`${import.meta.env.BASE_URL}sistema_integrado.webp`}
                                        type="image/webp"
                                    />
                                    <img
                                        src={`${import.meta.env.BASE_URL}captura_siap.png`}
                                        alt="Sistema Integrado de Administración de Personal - Interfaz del sistema SIAP"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                        width="619"
                                        height="364"
                                    />
                                </picture>
                                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold px-3 py-1 rounded-full bg-brand-primary/90 backdrop-blur-sm text-white shadow">
                                    Sistema Integrado
                                </span>
                            </div>
                        </div>
                    </motion.article>

                    {/* Pillars Card */}
                    <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        whileHover={{ y: -5, scale: 1.01 }}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl border-l-4 border-l-brand-accent border-y border-r border-slate-200 dark:border-slate-800 transition-shadow duration-300"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-brand-accent/10 p-2 rounded-lg text-brand-accent">
                                <Network className="h-5 w-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Elementos Esenciales de Gestión
                            </h3>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 ml-12">
                            El SIAP administra y controla tres pilares fundamentales:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            {pillars.map((pillar) => (
                                <div
                                    key={pillar.number}
                                    className="relative bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden group hover:shadow-md transition-shadow duration-300"
                                >
                                    <span className="absolute top-3 right-4 text-5xl font-black text-brand-primary/8 dark:text-brand-accent/10 select-none leading-none">
                                        {pillar.number}
                                    </span>
                                    <div className={`${pillar.iconBg} w-11 h-11 rounded-xl flex items-center justify-center mb-4`}>
                                        <pillar.icon className={`h-5 w-5 ${pillar.iconColor}`} />
                                    </div>
                                    <strong className="block text-slate-900 dark:text-white mb-2 font-semibold">
                                        {pillar.title}
                                    </strong>
                                    <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {pillar.description}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/30 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
                            El <strong className="text-slate-900 dark:text-white">SIAP</strong> no es solo un liquidador de sueldos; es un sistema <strong className="text-brand-primary dark:text-brand-accent">INTEGRAL</strong>. Va más allá de la cuestión numérica, centrándose en el análisis cualitativo del personal.
                        </p>
                    </motion.article>

                    {/* Structure Card */}
                    <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        whileHover={{ y: -5, scale: 1.01 }}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl border-l-4 border-l-brand-primary border-y border-r border-slate-200 dark:border-slate-800 transition-shadow duration-300"
                    >
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="bg-brand-primary/10 p-2 rounded-lg text-brand-primary dark:text-brand-accent">
                                <Building2 className="h-5 w-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Estructura y Dependencia
                            </h3>
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                            La administración integral está a cargo de la{" "}
                            <strong className="text-slate-900 dark:text-white">
                                Dirección General de Coordinación del Sector Público
                            </strong>
                            , dependiente de la Subsecretaría Legal y Técnica. Esta unidad actúa como organismo ejecutor, garantizando su correcta implementación.
                        </p>

                        <div className="bg-brand-primary/5 dark:bg-brand-primary/10 p-6 rounded-xl border border-brand-primary/15 dark:border-brand-primary/20">
                            <div className="flex items-center gap-2 mb-4">
                                <Landmark className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0" />
                                <span className="text-xs font-bold uppercase tracking-widest text-brand-primary dark:text-brand-accent">
                                    Unidad Coordinadora
                                </span>
                            </div>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {managedItems.map((item, index) => (
                                    <li key={index} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                        <item.icon className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0" />
                                        <span className="text-sm">{item.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.article>

                    {/* Org Chart Card */}
                    <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl border-l-4 border-l-brand-secondary border-y border-r border-slate-200 dark:border-slate-800 transition-shadow duration-300"
                    >
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="bg-brand-secondary/10 p-2 rounded-lg text-brand-secondary dark:text-blue-400">
                                <Share2 className="h-5 w-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Estructura Organizativa
                            </h3>
                        </div>

                        <div className="overflow-x-auto -mx-2">
                            <div className="min-w-[700px] px-2 flex flex-col items-center">

                                {/* SIAP top box */}
                                <div className="bg-brand-primary rounded-2xl px-10 py-4 text-white text-center shadow-lg">
                                    <p className="text-2xl font-black tracking-wider">SIAP</p>
                                    <p className="text-[11px] font-semibold uppercase tracking-wide opacity-90 mt-0.5 leading-snug">
                                        Sistema Integrado de Administración de Personal
                                    </p>
                                </div>

                                {/* Connector → ÓRGANO RECTOR */}
                                <div className="flex flex-col items-center">
                                    <div className="w-px h-6 bg-brand-primary" />
                                    <ArrowDown className="h-3 w-3 text-brand-primary" strokeWidth={3} />
                                </div>

                                {/* ÓRGANO RECTOR */}
                                <div className="border-2 border-slate-300 dark:border-slate-600 rounded-xl px-8 py-3 text-center bg-white dark:bg-slate-800 shadow-sm">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-primary dark:text-brand-accent mb-1">
                                        — Órgano Rector —
                                    </p>
                                    <p className="font-bold text-slate-800 dark:text-white text-sm">
                                        Dirección General de Coordinación del Sector Público
                                    </p>
                                </div>

                                {/* Connector → branches */}
                                <div className="w-px h-6 bg-slate-400 dark:bg-slate-500" />

                                {/* Horizontal line + 6 branches */}
                                <div className="relative w-full">
                                    <div className="absolute top-0 left-[8.33%] right-[8.33%] h-px bg-slate-400 dark:bg-slate-500" />
                                    <div className="grid grid-cols-6 gap-2">
                                        {directions.map((dir, i) => (
                                            <div key={i} className="flex flex-col items-center h-full">
                                                <div className="flex flex-col items-center shrink-0">
                                                    <div className="w-px h-5 bg-slate-400 dark:bg-slate-500" />
                                                    <ArrowDown className="h-3 w-3 text-slate-400 dark:text-slate-500" strokeWidth={3} />
                                                </div>
                                                <div className={`flex-1 border-2 ${dir.borderColor} rounded-xl p-3 text-center bg-white dark:bg-slate-800/80 w-full flex flex-col items-center justify-between`}>
                                                    <p className={`text-[11px] font-bold uppercase leading-tight ${dir.textColor} mb-3`}>
                                                        {dir.title}
                                                    </p>
                                                    <div className={`w-10 h-10 rounded-full ${dir.iconBg} flex items-center justify-center shrink-0`}>
                                                        <dir.icon className={`h-5 w-5 ${dir.iconColor}`} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </motion.article>

                </motion.div>

            </div>
        </section>
    );
}
