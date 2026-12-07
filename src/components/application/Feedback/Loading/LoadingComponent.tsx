"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const LoadingComponent = () => {
  const t = useTranslations("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value = Math.min(value + Math.random() * 9 + 2, 100);
      setProgress(value);

      if (value >= 100) clearInterval(interval);
    }, 160);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          className="fixed inset-0 z-9999 flex items-center justify-center overflow-hidden bg-background"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Architectural Grid */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />

          {/* Decorative Lines */}
          <motion.div
            className="absolute left-[12%] top-0 h-full w-px bg-border"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.2 }}
            style={{ transformOrigin: "top" }}
          />

          <motion.div
            className="absolute right-[12%] top-0 h-full w-px bg-border"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            style={{ transformOrigin: "bottom" }}
          />

          <div className="relative flex w-full max-w-md flex-col items-center px-8">
            {/* Logo Reveal */}
            <div className="relative mb-12 overflow-hidden">
              <motion.img
                src="/logo-dark.png"
                alt="Mawtin"
                className="h-auto w-36 object-contain"
                initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                animate={{
                  opacity: 1,
                  clipPath: "inset(0 0% 0 0)",
                }}
                transition={{
                  duration: 1.3,
                  ease: [0.76, 0, 0.24, 1],
                }}
              />
            </div>

            {/* Brand */}
            <motion.div
              className="mb-10 flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className="text-sm font-medium tracking-[0.5em] text-foreground">
                {t("brand")}
              </span>

              <span className="text-[10px] tracking-[0.2em] text-muted-foreground">
                {t("tagline")}
              </span>
            </motion.div>

            {/* Progress */}
            <div className="w-full">
              <div className="mb-3 flex items-end justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t("status")}
                </span>

                <span className="font-mono text-sm tabular-nums text-foreground">
                  {Math.round(progress).toString().padStart(2, "0")}%
                </span>
              </div>

              <div className="h-px w-full overflow-hidden bg-border">
                <motion.div
                  className="h-full bg-primary"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Footer */}
            <motion.div
              className="mt-16 flex w-full items-center justify-between text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span>{t("identity")}</span>
              <span>{t("est")}</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingComponent;
