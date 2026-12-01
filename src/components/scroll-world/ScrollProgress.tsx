import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";

type ScrollProgressProps = {
    progress: MotionValue<number>;
};

export function ScrollProgress({ progress }: ScrollProgressProps) {
    return (
        <div
            className="absolute inset-x-0 top-0 z-50 h-[3px] bg-white/10"
            aria-hidden="true"
        >
            <motion.div
                className="h-full origin-left bg-brand-accent"
                style={{ scaleX: progress }}
            />
        </div>
    );
}
