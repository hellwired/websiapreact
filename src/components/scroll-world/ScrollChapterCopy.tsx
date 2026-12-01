import { ArrowRight, RotateCcw } from "lucide-react";
import { motion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { ScrollChapter } from "../../data/scrollWorld";
import { chapterCenters } from "../../data/scrollWorld";

type ScrollChapterCopyProps = {
    chapter: ScrollChapter;
    index: number;
    progress: MotionValue<number>;
    active: boolean;
    onRestart: () => void;
};

export function ScrollChapterCopy({
    chapter,
    index,
    progress,
    active,
    onRestart,
}: ScrollChapterCopyProps) {
    const center = chapterCenters[index];
    const isFirst = index === 0;
    const isLast = index === chapterCenters.length - 1;
    const enterStart = Math.max(0, center - 0.075);
    const enterEnd = Math.max(0.018, center - 0.038);
    const exitStart = Math.min(0.982, center + 0.048);
    const exitEnd = Math.min(1, center + 0.082);

    const inputRange = isFirst
        ? [0, exitStart, exitEnd]
        : isLast
            ? [enterStart, enterEnd, 1]
            : [enterStart, enterEnd, exitStart, exitEnd];
    const opacityRange = isFirst
        ? [1, 1, 0]
        : isLast
            ? [0, 1, 1]
            : [0, 1, 1, 0];
    const yRange = isFirst
        ? [0, 0, -24]
        : isLast
            ? [24, 0, 0]
            : [24, 0, 0, -24];

    const opacity = useTransform(progress, inputRange, opacityRange);
    const y = useTransform(progress, inputRange, yRange);

    return (
        <motion.article
            style={{ opacity, y }}
            aria-hidden={!active}
            className={`scroll-world-copy absolute inset-x-0 bottom-0 z-30 flex min-h-[58%] items-end px-5 pb-8 pl-5 pr-16 pt-28 sm:px-8 sm:pr-20 md:inset-y-0 md:left-0 md:right-auto md:w-[58%] md:min-h-0 md:items-center md:px-10 md:pb-0 md:pt-0 lg:w-1/2 xl:w-[44%] xl:px-16 ${active ? "pointer-events-auto" : "pointer-events-none"}`}
        >
            <div className="scroll-world-copy-inner w-full max-w-[520px] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.4)]">
                <p className="scroll-world-eyebrow mb-3 text-[0.68rem] font-bold tracking-[0.22em] text-white/70 sm:text-xs">
                    {chapter.eyebrow}
                </p>

                <h1 className="scroll-world-title max-w-[16ch] text-[clamp(2rem,5vw,4.65rem)] font-black leading-[0.98] tracking-[-0.045em] text-balance">
                    {chapter.title}
                </h1>

                <p className="scroll-world-description mt-4 max-w-[48ch] text-sm leading-relaxed text-slate-200 sm:text-base md:mt-6 md:text-lg">
                    {chapter.description}
                </p>

                {chapter.facts && (
                    <dl className={`scroll-world-facts mt-6 hidden gap-px overflow-hidden rounded-xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid ${chapter.facts.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                        {chapter.facts.map((fact) => (
                            <div key={`${fact.label}-${fact.value}`} className="bg-slate-950/35 px-4 py-3">
                                <dt className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-white/50">
                                    {fact.label}
                                </dt>
                                <dd className="mt-1 text-sm font-semibold text-white">
                                    {fact.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}

                {chapter.tags && (
                    <ul className="scroll-world-tags mt-5 hidden flex-wrap gap-2 md:flex" aria-label="Conceptos clave">
                        {chapter.tags.map((tag) => (
                            <li key={tag} className="rounded-full border border-white/20 bg-slate-950/35 px-3 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-md">
                                {tag}
                            </li>
                        ))}
                    </ul>
                )}

                {(chapter.actions || isLast) && (
                    <div className="scroll-world-actions mt-6 flex flex-wrap gap-3 md:mt-7">
                        {chapter.actions?.map((action) => (
                            <a
                                key={action.label}
                                href={action.href}
                                target={action.external ? "_blank" : undefined}
                                rel={action.external ? "noopener noreferrer" : undefined}
                                tabIndex={active ? 0 : -1}
                                className={action.variant === "primary"
                                    ? "scroll-world-action inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-accent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#bb4b35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                                    : "scroll-world-action inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                }
                            >
                                {action.label}
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                        ))}

                        {isLast && (
                            <button
                                type="button"
                                onClick={onRestart}
                                tabIndex={active ? 0 : -1}
                                className="scroll-world-restart inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold text-white/75 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                                Volver al inicio
                            </button>
                        )}
                    </div>
                )}
            </div>
        </motion.article>
    );
}
