import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { chapterCenters, scrollChapters } from "../../data/scrollWorld";
import type { ScrollChapter } from "../../data/scrollWorld";
import { ResponsiveSceneImage } from "./ResponsiveSceneImage";
import { ScrollWorldStage } from "./ScrollWorldStage";

function closestChapter(progress: number) {
    return chapterCenters.reduce((closest, center, index) =>
        Math.abs(center - progress) < Math.abs((chapterCenters[closest] ?? 0) - progress)
            ? index
            : closest, 0);
}

function StaticChapter({ chapter, index }: { chapter: ScrollChapter; index: number }) {
    const Heading = index === 0 ? "h1" : "h2";

    return (
        <article
            id={`capitulo-${chapter.id}`}
            className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-[#030914] px-5 pb-10 pt-28 text-white sm:px-8 md:items-center md:px-12 lg:px-16"
        >
            <div className="absolute inset-0" aria-hidden="true">
                <ResponsiveSceneImage chapter={chapter} eager={index === 0} />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,8,18,0.08)_0%,rgba(2,8,18,0.32)_38%,rgba(2,8,18,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(2,8,18,0.96)_0%,rgba(2,8,18,0.78)_38%,rgba(2,8,18,0.12)_100%)]" aria-hidden="true" />

            <div className="relative z-10 max-w-[520px]">
                <p className="mb-3 text-xs font-bold tracking-[0.2em] text-white/65">{chapter.eyebrow}</p>
                <Heading className="text-[clamp(2.2rem,6vw,4.8rem)] font-black leading-[0.98] tracking-[-0.045em] text-balance">
                    {chapter.title}
                </Heading>
                <p className="mt-5 text-base leading-relaxed text-slate-200 md:text-lg">{chapter.description}</p>

                {chapter.actions && (
                    <div className="mt-7 flex flex-wrap gap-3">
                        {chapter.actions.map((action) => (
                            <a
                                key={action.label}
                                href={action.href}
                                target={action.external ? "_blank" : undefined}
                                rel={action.external ? "noopener noreferrer" : undefined}
                                className={action.variant === "primary"
                                    ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-accent px-5 py-2.5 text-sm font-bold text-white"
                                    : "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md"
                                }
                            >
                                {action.label}
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
}

export function ScrollWorld() {
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const nextIndex = closestChapter(latest);
        setActiveIndex((current) => current === nextIndex ? current : nextIndex);
    });

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(([entry]) => {
            document.body.classList.toggle("scroll-world-active", Boolean(entry?.isIntersecting));
        }, { threshold: 0.01 });

        observer.observe(section);

        return () => {
            observer.disconnect();
            document.body.classList.remove("scroll-world-active");
        };
    }, []);

    useEffect(() => {
        const nextChapter = scrollChapters[activeIndex + 1];
        if (!nextChapter) return;

        const preload = new Image();
        preload.src = `${nextChapter.imageBase}-1280.avif`;
    }, [activeIndex]);

    const scrollToChapter = useCallback((index: number) => {
        const section = sectionRef.current;
        const center = chapterCenters[index];
        if (!section || center === undefined) return;

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const stageHeight = section.firstElementChild?.getBoundingClientRect().height
            ?? Math.max(1, window.innerHeight - 64);
        const travel = Math.max(0, section.offsetHeight - stageHeight);

        window.scrollTo({
            top: sectionTop + travel * center,
            behavior: reduceMotion ? "auto" : "smooth",
        });
    }, [reduceMotion]);

    if (reduceMotion) {
        return (
            <section ref={sectionRef} id="scroll-world" aria-label="Recorrido por el SIAP" className="bg-[#030914]">
                {scrollChapters.map((chapter, index) => (
                    <StaticChapter key={chapter.id} chapter={chapter} index={index} />
                ))}
            </section>
        );
    }

    return (
        <section
            ref={sectionRef}
            id="scroll-world"
            aria-label="Recorrido interactivo por el SIAP"
            className="relative h-[1000svh] bg-[#030914]"
        >
            <ScrollWorldStage
                progress={scrollYProgress}
                activeIndex={activeIndex}
                onChapterSelect={scrollToChapter}
            />
        </section>
    );
}
