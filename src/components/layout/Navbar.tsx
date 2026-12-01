import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";
import { ThemeToggle } from "./ThemeToggle";
import { motion } from "framer-motion";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { CONFIG } from "../../config";

const navLinks = [
    { name: "Inicio", href: "#scroll-world" },
    { name: "Quiénes Somos", href: "#nosotros" },
    { name: "Contacto", href: "#contacto" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeHash, setActiveHash] = useState("#");
    const [animationParent] = useAutoAnimate();

    // UX: Detector de sección actual y actualización de la URL activa
    useEffect(() => {
        const handleHashChange = () => {
             setActiveHash(window.location.hash || "#");
        };

        // Escuchar cambios explícitos de hash
        window.addEventListener("hashchange", handleHashChange);
        handleHashChange(); // Inicial

        // Observador que detecta qué sección está en pantalla al hacer scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && entry.target.id) {
                    setActiveHash(`#${entry.target.id}`);
                }
            });
        }, { threshold: 0.3 });

        // Observar todas las secciones que coincidan con nuestros enlaces
        navLinks.forEach(link => {
            if (link.href !== "#") {
                const element = document.querySelector(link.href);
                if (element) observer.observe(element);
            }
        });

        return () => {
            window.removeEventListener("hashchange", handleHashChange);
            observer.disconnect();
        };
    }, []);

    // UX: Evitar que se desplace el fondo cuando el menú móvil está abierto
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    return (
        <nav ref={animationParent} className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-lg dark:border-slate-800/50 dark:bg-slate-950/80 transition-colors shadow-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
                {/* Brand / Logo */}
                <a href="#scroll-world" className="flex items-center gap-2 outline-none rounded-md focus-visible:ring-2 focus-visible:ring-brand-primary" onClick={() => setIsOpen(false)}>
                    <img
                        src={`${import.meta.env.BASE_URL}logo.png`}
                        alt="Logo SIAP Misiones"
                        className="h-10 w-auto object-contain cursor-pointer dark:brightness-0 dark:invert transition-all hover:scale-105 active:scale-95"
                    />
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    <ul className="flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                        {navLinks.map((link) => {
                            const isActive = activeHash === link.href || (activeHash === "" && link.href === "#");
                            
                            return (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className={`relative px-3 py-2 rounded-md transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                                            isActive 
                                                ? "text-brand-primary dark:text-brand-accent font-semibold bg-brand-primary/5 dark:bg-brand-primary/10" 
                                                : "hover:text-brand-primary dark:hover:text-brand-accent hover:bg-slate-50 dark:hover:bg-slate-900/50"
                                        }`}
                                    >
                                        {link.name}
                                        {/* UX: Indicador visual animado con framer-motion */}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-active-indicator"
                                                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-brand-primary dark:bg-brand-accent rounded-full mb-[1px]"
                                            />
                                        )}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-6">
                        <ThemeToggle />
                        <Button asChild className="hidden lg:inline-flex bg-brand-accent hover:bg-brand-accent/90 text-white shadow-sm transition-transform hover:scale-105 active:scale-95">
                            <a href={CONFIG.recibosUrl} target="_blank" rel="noopener noreferrer">
                                Ver Mis Recibos
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Mobile menu toggle & actions */}
                <div className="flex md:hidden items-center gap-2">
                    <ThemeToggle />
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setIsOpen(!isOpen)}
                        aria-expanded={isOpen}
                        aria-label="Alternar menú"
                        className="transition-transform active:scale-90"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Nav Overlay y Menú (Ahora animado automáticamente por useAutoAnimate al montarse/desmontarse) */}
            {isOpen && (
                <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-900 shadow-xl overflow-y-auto">
                <div className="container mx-auto px-4 py-6 flex flex-col h-full">
                    <ul className="flex flex-col space-y-2 text-base font-medium text-slate-600 dark:text-slate-300">
                        {navLinks.map((link) => {
                            const isActive = activeHash === link.href || (activeHash === "" && link.href === "#");
                            return (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className={`relative block px-4 py-3 rounded-lg transition-colors overflow-hidden ${
                                            isActive 
                                                ? "text-brand-primary dark:text-brand-accent font-semibold" 
                                                : "hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-brand-primary dark:hover:text-brand-accent"
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="mobile-nav-active-indicator"
                                                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                                                className="absolute inset-0 bg-brand-primary/10 dark:bg-brand-primary/20 border-l-4 border-brand-primary rounded-lg z-0"
                                            />
                                        )}
                                        <span className="relative z-10">{link.name}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                    
                    <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
                        <Button asChild className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white h-12 text-lg">
                            <a href={CONFIG.recibosUrl} target="_blank" rel="noopener noreferrer">
                                Ver Mis Recibos
                            </a>
                        </Button>
                        <p className="text-center text-xs text-slate-400 mt-4">
                            Ministerio de Economía y Servicios Públicos
                        </p>
                    </div>
                </div>
            </div>
            )}
        </nav>
    );
}
