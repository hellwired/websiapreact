import type { MotionValue } from "framer-motion";
import { scrollChapters } from "../../data/scrollWorld";
import { ScrollProgress } from "./ScrollProgress";

type ScrollWorldNavigationProps = {
    progress: MotionValue<number>;
    activeIndex: number;
    onChapterSelect: (index: number) => void;
};

export function ScrollWorldNavigation({
    progress,
    activeIndex,
    onChapterSelect,
}: ScrollWorldNavigationProps) {
    return (
        <>
            <ScrollProgress progress={progress} />

            <div className="scroll-world-brand absolute left-5 top-5 z-40 flex items-center gap-3 sm:left-8 md:left-10 xl:left-16">
                <span className="h-3 w-3 rounded-sm bg-brand-accent shadow-[0_0_24px_rgba(168,68,48,0.6)]" aria-hidden="true" />
                <span className="text-sm font-black tracking-[0.08em] text-white">SIAP</span>
                <span className="hidden text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/45 sm:inline">
                    Sistema Integrado
                </span>
            </div>

            <nav
                aria-label="Capítulos del recorrido SIAP"
                className="absolute right-8 top-5 z-40 hidden rounded-full border border-white/15 bg-slate-950/45 p-1.5 backdrop-blur-xl lg:block xl:right-16"
            >
                <ul className="flex items-center">
                    {scrollChapters.map((chapter, index) => {
                        const active = index === activeIndex;

                        return (
                            <li key={chapter.id}>
                                <button
                                    type="button"
                                    onClick={() => onChapterSelect(index)}
                                    aria-current={active ? "step" : undefined}
                                    className={`min-h-10 rounded-full px-4 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${active ? "bg-white text-slate-950" : "text-white/60 hover:bg-white/10 hover:text-white"}`}
                                >
                                    {chapter.shortLabel}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="scroll-world-counter absolute right-4 top-5 z-40 rounded-full border border-white/15 bg-slate-950/55 px-3 py-2 text-[0.65rem] font-bold tracking-[0.16em] text-white/75 backdrop-blur-xl lg:hidden">
                {String(activeIndex + 1).padStart(2, "0")} / {String(scrollChapters.length).padStart(2, "0")}
            </div>

            <nav
                aria-label="Navegación rápida entre capítulos"
                className="absolute right-2 top-1/2 z-40 -translate-y-1/2 sm:right-4 xl:right-8"
            >
                <ul className="flex flex-col gap-1.5">
                    {scrollChapters.map((chapter, index) => {
                        const active = index === activeIndex;

                        return (
                            <li key={chapter.id}>
                                <button
                                    type="button"
                                    onClick={() => onChapterSelect(index)}
                                    aria-label={`Ir al capítulo ${index + 1}: ${chapter.shortLabel}`}
                                    aria-current={active ? "step" : undefined}
                                    className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <span className={`block rounded-full transition-all ${active ? "h-3.5 w-3.5 bg-brand-accent ring-4 ring-white/15" : "h-1.5 w-1.5 bg-white/35 group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-white/70"}`} />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
}
