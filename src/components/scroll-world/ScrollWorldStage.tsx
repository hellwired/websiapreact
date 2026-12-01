import { motion, useMotionTemplate, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { chapterCenters, scrollChapters } from "../../data/scrollWorld";
import type { ScrollChapter } from "../../data/scrollWorld";
import { ResponsiveSceneImage } from "./ResponsiveSceneImage";
import { ScrollChapterCopy } from "./ScrollChapterCopy";
import { ScrollWorldNavigation } from "./ScrollWorldNavigation";

type ScrollWorldStageProps = {
    progress: MotionValue<number>;
    activeIndex: number;
    onChapterSelect: (index: number) => void;
};

type SceneLayerProps = {
    chapter: ScrollChapter;
    index: number;
    progress: MotionValue<number>;
};

function SceneLayer({ chapter, index, progress }: SceneLayerProps) {
    const center = chapterCenters[index] ?? 0;
    const previousCenter = chapterCenters[index - 1];
    const nextCenter = chapterCenters[index + 1];
    const leftMidpoint = previousCenter === undefined ? 0 : (previousCenter + center) / 2;
    const rightMidpoint = nextCenter === undefined ? 1 : (center + nextCenter) / 2;
    const fade = 0.045;
    const start = Math.max(0, leftMidpoint - fade);
    const fullyVisible = Math.min(1, leftMidpoint + fade);
    const fadeOut = Math.max(0, rightMidpoint - fade);
    const end = Math.min(1, rightMidpoint + fade);
    const isFirst = index === 0;
    const isLast = index === scrollChapters.length - 1;

    const opacityInput = isFirst
        ? [0, fadeOut, end]
        : isLast
            ? [start, fullyVisible, 1]
            : [start, fullyVisible, fadeOut, end];
    const opacityOutput = isFirst
        ? [1, 1, 0]
        : isLast
            ? [0, 1, 1]
            : [0, 1, 1, 0];

    const opacity = useTransform(progress, opacityInput, opacityOutput);
    const scale = useTransform(progress, [start, center, end], chapter.camera.scale);
    const x = useTransform(progress, [start, center, end], chapter.camera.x.map((value) => `${value}%`));
    const y = useTransform(progress, [start, center, end], chapter.camera.y.map((value) => `${value}%`));
    const blur = useTransform(progress, [start, center, end], [1.4, 0, 1.4]);
    const filter = useMotionTemplate`blur(${blur}px) saturate(0.92)`;

    return (
        <motion.div
            aria-hidden="true"
            className="absolute -inset-[4%] will-change-transform"
            style={{ opacity, scale, x, y, filter }}
        >
            <ResponsiveSceneImage chapter={chapter} eager={index === 0} />
        </motion.div>
    );
}

export function ScrollWorldStage({
    progress,
    activeIndex,
    onChapterSelect,
}: ScrollWorldStageProps) {
    const mistX = useTransform(progress, [0, 1], ["-14%", "14%"]);
    const mistOpacity = useTransform(progress, [0, 0.5, 1], [0.2, 0.36, 0.18]);

    return (
        <div className="scroll-world-stage sticky top-16 h-[calc(100svh-4rem)] min-h-0 overflow-hidden bg-[#030914] text-white">
            <div className="absolute inset-0 z-0" aria-hidden="true">
                {scrollChapters.map((chapter, index) =>
                    Math.abs(index - activeIndex) <= 1 ? (
                        <SceneLayer
                            key={chapter.id}
                            chapter={chapter}
                            index={index}
                            progress={progress}
                        />
                    ) : null)}
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(2,8,18,0.08)_0%,rgba(2,8,18,0.18)_36%,rgba(2,8,18,0.95)_100%)] md:bg-[linear-gradient(90deg,rgba(2,8,18,0.95)_0%,rgba(2,8,18,0.80)_30%,rgba(2,8,18,0.22)_58%,rgba(2,8,18,0.08)_100%)]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(3,9,20,0.5)_0%,transparent_18%,transparent_75%,rgba(3,9,20,0.48)_100%)]"
            />

            <motion.div
                aria-hidden="true"
                style={{ x: mistX, opacity: mistOpacity }}
                className="absolute -bottom-20 left-[-15%] z-20 h-56 w-[130%] rounded-[50%] bg-white/10 blur-3xl"
            />

            <ScrollWorldNavigation
                progress={progress}
                activeIndex={activeIndex}
                onChapterSelect={onChapterSelect}
            />

            <div className="absolute inset-0 z-30">
                {scrollChapters.map((chapter, index) => (
                    <ScrollChapterCopy
                        key={chapter.id}
                        chapter={chapter}
                        index={index}
                        progress={progress}
                        active={activeIndex === index}
                        onRestart={() => onChapterSelect(0)}
                    />
                ))}
            </div>

            <div className="pointer-events-none absolute bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/45 lg:flex">
                <span className="h-px w-8 bg-white/25" />
                Desplazá para recorrer el sistema
                <span className="h-px w-8 bg-white/25" />
            </div>
        </div>
    );
}
