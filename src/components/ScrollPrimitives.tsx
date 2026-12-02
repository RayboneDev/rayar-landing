import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Ultra-thin 2px reading progress hairline positioned cleanly on the bottom
 * edge of the sticky header. Expands right-to-left (RTL) via GPU-composited scaleX.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-right bg-forest-accent dark:bg-sage-accent"
      />
    </div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Refined compositor-only section reveal triggered once upon entering the viewport.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
