import type { CSSProperties } from "react";
import type { ScrollChapter } from "../../data/scrollWorld";

type ResponsiveSceneImageProps = {
    chapter: ScrollChapter;
    eager?: boolean;
};

type SceneImageStyle = CSSProperties & {
    "--scene-position-mobile": string;
    "--scene-position-tablet": string;
    "--scene-position-desktop": string;
};

export function ResponsiveSceneImage({ chapter, eager = false }: ResponsiveSceneImageProps) {
    const srcSet = (extension: "avif" | "webp") =>
        [768, 1280, 1672]
            .map((width) => `${chapter.imageBase}-${width}.${extension} ${width}w`)
            .join(", ");

    const style: SceneImageStyle = {
        "--scene-position-mobile": chapter.objectPosition.mobile,
        "--scene-position-tablet": chapter.objectPosition.tablet,
        "--scene-position-desktop": chapter.objectPosition.desktop,
    };

    return (
        <picture className="block h-full w-full">
            <source
                type="image/avif"
                srcSet={srcSet("avif")}
                sizes="100vw"
            />
            <source
                type="image/webp"
                srcSet={srcSet("webp")}
                sizes="100vw"
            />
            <img
                src={`${chapter.imageBase}-1280.webp`}
                alt={chapter.imageAlt}
                width="1672"
                height="941"
                loading={eager ? "eager" : "lazy"}
                fetchPriority={eager ? "high" : "auto"}
                decoding="async"
                className="scroll-world-media h-full w-full object-cover"
                style={style}
            />
        </picture>
    );
}
