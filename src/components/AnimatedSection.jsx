import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const directionVariants = {
    up: { hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } },
    down: { hidden: { y: -30, opacity: 0 }, visible: { y: 0, opacity: 1 } },
    left: { hidden: { x: -30, opacity: 0 }, visible: { x: 0, opacity: 1 } },
    right: { hidden: { x: 30, opacity: 0 }, visible: { x: 0, opacity: 1 } },
    fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
    scale: { hidden: { scale: 0.95, opacity: 0 }, visible: { scale: 1, opacity: 1 } },
};

export default function AnimatedSection({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.6,
    className = '',
    stagger = false,
    ...props
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.15 });
    const variants = directionVariants[direction] || directionVariants.up;

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={variants}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}
