import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { CONFIG } from "../../config";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-white dark:bg-slate-950 pt-20 pb-32">
            {/* Background Decorative Pattern estático */}
            <div className="absolute inset-0 z-0 opacity-5 dark:opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Blob decorativo flotante de fondo */}
            <motion.div
                animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-brand-primary/5 dark:bg-brand-primary/10 blur-3xl pointer-events-none"
            />
            <motion.div
                animate={{ y: [0, 14, 0], x: [0, -8, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-10 -left-20 w-80 h-80 rounded-full bg-brand-secondary/5 dark:bg-brand-secondary/10 blur-3xl pointer-events-none"
            />

            {/* Contenedor principal con efecto Float */}
            <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="container relative z-10 mx-auto px-4 md:px-8"
            >
                <div className="mx-auto max-w-4xl text-center">

                    {/* Badge institucional con efecto Shimmer */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 flex justify-center"
                    >
                        <span className="relative overflow-hidden rounded-full bg-brand-primary/10 px-4 py-1.5 text-sm font-semibold text-brand-primary dark:bg-brand-primary/20 dark:text-brand-accent border border-brand-primary/20 dark:border-brand-primary/30 transition-all duration-300 hover:scale-105 hover:bg-brand-primary/20 dark:hover:bg-brand-primary/30 cursor-default group">
                            <span className="relative z-10">Gobierno de la Provincia de Misiones</span>
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 dark:via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite] skew-x-12 z-0" />
                        </span>
                    </motion.div>

                    {/* Título principal */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight"
                    >
                        <span className="text-slate-500 dark:text-slate-400 text-2xl sm:text-3xl md:text-4xl font-semibold block mb-2">
                            El Sistema Integrado de
                        </span>
                        <span className="text-slate-900 dark:text-white">
                            Administración de Personal
                        </span>
                        {" "}
                        <span className="text-brand-accent">
                            (SIAP)
                        </span>
                    </motion.h1>

                    {/* Separador decorativo */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="mx-auto my-7 h-0.5 w-20 rounded-full bg-brand-secondary origin-center"
                    />

                    {/* Descripción */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 dark:text-slate-400 md:text-xl leading-relaxed"
                    >
                        Es la herramienta tecnológica central y la estructura organizativa de la{" "}
                        <strong className="font-semibold text-slate-800 dark:text-slate-200">Provincia de Misiones</strong>
                        {" "}para gestionar integralmente a todas las personas que trabajan en la{" "}
                        <strong className="font-semibold text-slate-800 dark:text-slate-200">Administración Pública Provincial</strong>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Button asChild size="lg" className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent/90 text-white text-lg h-12 px-8">
                            <a href={CONFIG.recibosUrl} target="_blank" rel="noopener noreferrer">
                                Acceso a Mis Recibos.
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </a>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8">
                            <a href="#contacto">
                                Conocer más
                            </a>
                        </Button>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
}
