import React, { PropsWithChildren } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealVariant = "fade" | "rise" | "scale" | "blur";

const variantMap: Record<RevealVariant, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  rise: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(12px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
};

type RevealProps = PropsWithChildren<{
  delay?: number;
  duration?: number;
  className?: string;
  variant?: RevealVariant;
  once?: boolean;
}>;

export function Reveal({
  delay = 0,
  duration = 0.6,
  className,
  children,
  variant = "rise",
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={cn("will-change-transform", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.3 }}
      variants={variantMap[variant]}
      transition={{ delay, duration, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggeredReveal({
  items,
  variant = "rise",
  gap = 0.08,
  duration = 0.5,
}: {
  items: React.ReactNode[];
  variant?: RevealVariant;
  gap?: number;
  duration?: number;
}) {
  return (
    <>
      {items.map((child, idx) => (
        <Reveal
          key={idx}
          delay={idx * gap}
          duration={duration}
          variant={variant}
        >
          {child}
        </Reveal>
      ))}
    </>
  );
}


