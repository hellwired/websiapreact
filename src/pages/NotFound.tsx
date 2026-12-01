import { Button } from "../components/ui/Button";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center px-4">
            <div className="text-center max-w-md">
                <div className="mb-8">
                    <span className="text-8xl font-black text-brand-primary/10 dark:text-brand-accent/10 select-none">
                        404
                    </span>
                </div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                    Página No Encontrada
                </h1>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Lo sentimos, la página que buscas no existe o fue movida.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild>
                        <a href="/React/websiapreact/">
                            <Home className="mr-2 h-4 w-4" />
                            Volver al Inicio
                        </a>
                    </Button>
                    <Button variant="outline" onClick={() => window.history.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Volver Atrás
                    </Button>
                </div>
            </div>
        </div>
    );
}