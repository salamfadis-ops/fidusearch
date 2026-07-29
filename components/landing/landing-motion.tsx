"use client";

import { LazyMotion, m, useReducedMotion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const loadMotionFeatures = () =>
  import("@/components/motion/dom-animation").then((module) => module.default);

type LandingMotionProviderProps = {
  children: ReactNode;
};

export function LandingMotionProvider({ children }: LandingMotionProviderProps) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      {children}
    </LazyMotion>
  );
}

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const offset = {
    up: { x: 0, y: 24 },
    left: { x: 24, y: 0 },
    right: { x: -24, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <m.div
      data-motion-reveal=""
      initial={shouldReduceMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
      {...props}
    >
      {children}
    </m.div>
  );
}

type StaggerProps = HTMLMotionProps<"div"> & {
  stagger?: number;
};

export function Stagger({ children, className, stagger = 0.08, ...props }: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -64px" }}
      variants={{
        hidden: {},
        visible: {
          transition: shouldReduceMotion ? { duration: 0 } : { staggerChildren: stagger },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, className, ...props }: HTMLMotionProps<"div">) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      data-motion-stagger-item=""
      variants={{
        hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </m.div>
  );
}
