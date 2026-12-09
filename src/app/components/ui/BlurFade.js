"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function BlurFade({
  children,
  className = "",
  delay = 0,
  duration = 0.45,
  yOffset = 10,
  blur = "8px",
}) {
  return (
    <motion.div
      initial={{ y: yOffset, opacity: 0, filter: `blur(${blur})` }}
      whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        delay: 0.04 + delay,
        duration,
        ease: "easeOut",
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
