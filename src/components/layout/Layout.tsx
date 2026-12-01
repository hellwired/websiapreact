import type { ReactNode } from "react";
import { FileText } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CONFIG } from "../../config";

interface LayoutProps {
    children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 w-full bg-white dark:bg-slate-950 pb-16 lg:pb-0">
                {children}
            </main>
            <Footer />

            {/* Barra de acceso rápido — solo mobile */}
            <div className="mobile-quick-access fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-t border-slate-200/50 dark:border-slate-800/50 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] px-4 py-3 transition-[opacity,transform] duration-300">
                <a
                    href={CONFIG.recibosUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-3 px-6 rounded-xl bg-brand-accent hover:bg-brand-accent/90 active:scale-[0.98] text-white font-semibold text-sm tracking-wide shadow-md transition-all duration-200"
                >
                    <FileText className="h-4 w-4 shrink-0" />
                    Acceder a Mis Recibos
                </a>
            </div>
        </div>
    );
}
