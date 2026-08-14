"use client";

import { AnimatePresence, motion } from "motion/react";

type ToastProps = {
  message: string;
  visible: boolean;
};

export function Toast({ message, visible }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 16, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 16, x: "-50%" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-8 left-1/2 z-[100] whitespace-nowrap rounded-lg bg-ink px-[18px] py-2.5 text-sm text-bg"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
