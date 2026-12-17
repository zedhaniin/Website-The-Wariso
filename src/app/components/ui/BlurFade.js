"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function BlurFade({
  children,
  className = "",
  delay = 0,
  duration = 0.38,
  yOffset = 10,
  blur = "6px",
}) {
  return (
    <motion.div
      initial={{ y: yOffset, opacity: 0, filter: `blur(${blur})` }}
      whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        delay: 0.03 + delay,
        duration,
        ease: "easeOut",
      }}
      className={cn("will-change-[transform,opacity,filter]", className)}
    >
      {children}
    </motion.div>
  );
}
