import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, FileText, Clock } from "lucide-react";
import { Button } from "../ui/Button";
import { CONFIG } from "../../config";

const MAP_SRC = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d885.8332223304808!2d-55.8938172!3d-27.365317299999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457be337817df63%3A0x7ab729198f57392b!2sSarmiento%201835%2C%20N3301%20Posadas%2C%20Misiones!5e0!3m2!1ses!2sar!4v1772569672196!5m2!1ses!2sar";

const directions = [
    {
        title: "Dirección General de Coordinación del Sector Público",
        email: "despachodgcsp@gmail.com",
        phone: "3764-44-7070",
        location: "Sarmiento 1847, 5° Piso — Posadas, Misiones",
        accentTop: "border-t-amber-500",
        borderSoft: "border-amber-200 dark:border-amber-500/25",
        iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
        iconColor: "text-amber-600 dark:text-amber-400",
        hoverShadow: "0 20px 40px -8px rgba(194, 245, 11, 0.3)",
    },
    {
        title: "RUL Registro Unico Laboral",
        email: "rul@siap.misiones.gob.ar",
        phone: null,
        location: "Sarmiento 1847, 5° Piso — Posadas, Misiones",
        accentTop: "border-t-orange-400",
        borderSoft: "border-orange-200 dark:border-orange-400/25",
        iconBg: "bg-orange-400/10 dark:bg-orange-400/20",
        iconColor: "text-orange-500 dark:text-orange-400",
        hoverShadow: "0 20px 40px -8px rgba(251,146,60,0.30)",
    },
    {
        title: "Dirección de Sistemas e Información de Personal",
        email: "atencion_usuarios@siap.misiones.gob.ar",
        phone: "3764-44-6534",
        location: "Sarmiento 1847, 4° Piso — Posadas, Misiones",
        accentTop: "border-t-emerald-500",
        borderSoft: "border-emerald-200 dark:border-emerald-500/25",
        iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        hoverShadow: "0 20px 40px -8px rgba(16,185,129,0.28)",
    },
    {
        title: "Dirección de Coordinación y Seguimiento",
        email: null,
        phone: "3764-44-7314",
        location: "Sarmiento 1847, 6° Piso — Posadas, Misiones",
        accentTop: "border-t-rose-400",
        borderSoft: "border-rose-200 dark:border-rose-400/25",
        iconBg: "bg-rose-400/10 dark:bg-rose-400/20",
        iconColor: "text-rose-500 dark:text-rose-400",
        hoverShadow: "0 20px 40px -8px rgba(251,113,133,0.30)",
    },
    {
        title: "Dirección de Función Pública",
        email: null,
        phone: "3764-44-4747",
        location: "Sarmiento 1847, 5° Piso — Posadas, Misiones",
        accentTop: "border-t-violet-400",
        borderSoft: "border-violet-200 dark:border-violet-400/25",
        iconBg: "bg-violet-400/10 dark:bg-violet-400/20",
        iconColor: "text-violet-500 dark:text-violet-400",
        hoverShadow: "0 20px 40px -8px rgba(167,139,250,0.30)",
    },
    {
        title: "Dirección de Administración de Personal",
        email: null,
        phone: null,
        location: "Sarmiento 1847, 2° Piso — Posadas, Misiones",
        accentTop: "border-t-sky-400",
        borderSoft: "border-sky-200 dark:border-sky-400/25",
        iconBg: "bg-sky-400/10 dark:bg-sky-400/20",
        iconColor: "text-sky-500 dark:text-sky-400",
        hoverShadow: "0 20px 40px -8px rgba(56,189,248,0.28)",
    },
    {
        title: "Dirección de Reconocimientos Médicos",
        email: "reconocimientosmedicosmisiones@gmail.com",
        phone: "3764-44-7026",
        location: null,
        accentTop: "border-t-teal-400",
        borderSoft: "border-teal-200 dark:border-teal-400/25",
        iconBg: "bg-teal-400/10 dark:bg-teal-400/20",
        iconColor: "text-teal-500 dark:text-teal-400",
        hoverShadow: "0 20px 40px -8px rgba(45,212,191,0.28)",
    },
];

export function Contact() {
    const [mapLoaded, setMapLoaded] = useState(false);

    return (
        <section id="contacto" className="relative py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="container mx-auto px-4 md:px-8">

                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Vías de Comunicación
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Información centralizada sobre nuestras oficinas y canales de contacto oficial para trámites administrativos.
                    </p>
                </div>

                {/* Tarjetas de direcciones */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-14">
                    {directions.map((dir, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.07 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                boxShadow: dir.hoverShadow,
                                transition: { duration: 0.2, ease: "easeOut" },
                            }}
                            className={`bg-white dark:bg-slate-950 rounded-2xl border-2 ${dir.borderSoft} border-t-4 ${dir.accentTop} shadow-sm p-6 flex flex-col gap-3`}
                        >
                            <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug mb-1">
                                {dir.title}
                            </h3>

                            {dir.email && (
                                <div className="flex items-start gap-2.5">
                                    <div className={`${dir.iconBg} p-1.5 rounded-md shrink-0`}>
                                        <Mail className={`h-3.5 w-3.5 ${dir.iconColor}`} />
                                    </div>
                                    <a
                                        href={`mailto:${dir.email}`}
                                        className="text-xs text-slate-600 dark:text-slate-400 hover:text-brand-primary dark:hover:text-brand-primary/80 transition-colors break-all"
                                    >
                                        {dir.email}
                                    </a>
                                </div>
                            )}

                            {dir.phone && (
                                <div className="flex items-center gap-2.5">
                                    <div className={`${dir.iconBg} p-1.5 rounded-md shrink-0`}>
                                        <Phone className={`h-3.5 w-3.5 ${dir.iconColor}`} />
                                    </div>
                                    <a
                                        href={`tel:+54${dir.phone.replace(/-/g, "")}`}
                                        className="text-xs text-slate-600 dark:text-slate-400 hover:text-brand-primary dark:hover:text-brand-primary/80 transition-colors"
                                    >
                                        {dir.phone}
                                    </a>
                                </div>
                            )}

                            {dir.location && (
                                <div className="flex items-start gap-2.5">
                                    <div className={`${dir.iconBg} p-1.5 rounded-md shrink-0`}>
                                        <MapPin className={`h-3.5 w-3.5 ${dir.iconColor}`} />
                                    </div>
                                    <span className="text-xs text-slate-600 dark:text-slate-400">
                                        {dir.location}
                                    </span>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Fila inferior: horario + mapa */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-4 bg-white dark:bg-slate-950 p-6 rounded-2xl shadow-md border border-slate-200 dark:border-slate-800 space-y-5"
                    >
                        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="bg-brand-primary/10 dark:bg-brand-primary/20 p-2 rounded-lg">
                                <Clock className="h-4 w-4 text-brand-primary dark:text-brand-primary/80" />
                            </div>
                            <h3 className="font-bold text-slate-900 dark:text-white">Horario de Atención</h3>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Lunes a Viernes de <strong className="text-slate-800 dark:text-slate-200">07:00 a 13:00 hs.</strong><br />
                            Días hábiles administrativos.
                        </p>
                        <Button asChild className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white">
                            <a href={CONFIG.recibosUrl} target="_blank" rel="noopener noreferrer">
                                <FileText className="mr-2 h-4 w-4" />
                                Ir al Portal de Recibos
                            </a>
                        </Button>
                    </motion.div>

                    {/* Mapa Interactivo */}
                    <div className="lg:col-span-8 min-h-[320px]">
                        <div className="h-full w-full min-h-[320px] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 relative shadow-lg">
                            {mapLoaded ? (
                                <>
                                    <iframe
                                        src={MAP_SRC}
                                        className="absolute inset-0 w-full h-full border-0"
                                        allowFullScreen={false}
                                        loading="lazy"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        sandbox="allow-scripts allow-same-origin allow-popups"
                                        title="Ubicación Central SIAP Misiones en Google Maps"
                                    />
                                    <button
                                        onClick={() => setMapLoaded(false)}
                                        className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 p-2 rounded-full shadow-lg hover:bg-white dark:hover:bg-slate-800 transition-colors"
                                        aria-label="Cerrar mapa"
                                    >
                                        <MapPin className="h-4 w-4 text-brand-primary dark:text-brand-primary/80" />
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setMapLoaded(true)}
                                    className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 cursor-pointer group"
                                    aria-label="Cargar mapa de ubicación"
                                >
                                    <div className="bg-brand-primary/10 dark:bg-brand-primary/20 p-5 rounded-full group-hover:bg-brand-primary/20 transition-colors duration-200">
                                        <MapPin className="h-10 w-10 text-brand-primary dark:text-brand-primary/80" />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">Sarmiento 1847, Posadas</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Hacer click para cargar el mapa</p>
                                    </div>
                                </button>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
