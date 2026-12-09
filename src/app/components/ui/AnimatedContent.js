"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AnimatedContent({
  children,
  className = "",
  delay = 0,
  duration = 0.55,
  yOffset = 22,
  xOffset = 0,
  scale = 1,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, x: xOffset, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
