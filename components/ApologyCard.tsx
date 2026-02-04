"use client";

import { motion, PanInfo, Variants } from "framer-motion";
import { ReactNode } from "react";

type ApologyCardProps = {
  children: ReactNode;
  direction: number; // -1 = prev, 1 = next
  onNext?: () => void;
  onPrev?: () => void;
};

const SWIPE_OFFSET = 90;
const SWIPE_VELOCITY = 500;

const cardVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function ApologyCard({
  children,
  direction,
  onNext,
  onPrev,
}: ApologyCardProps) {
  const handleDragEnd = (_: any, info: PanInfo) => {
    const { offset, velocity } = info;

    if (offset.x < -SWIPE_OFFSET || velocity.x < -SWIPE_VELOCITY) {
      onNext?.();
      return;
    }

    if (offset.x > SWIPE_OFFSET || velocity.x > SWIPE_VELOCITY) {
      onPrev?.();
      return;
    }
    // weak swipe → snaps back automatically
  };

  return (
    <motion.div
      custom={direction}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.18}
      onDragEnd={handleDragEnd}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 26,
      }}
      className="absolute inset-0 flex items-center justify-center px-5 select-none"
    >
      <div
        className="
           w-full
            rounded-2xl
            bg-white/60
            backdrop-blur
            border border-stone-200
            shadow-sm
            px-6 py-8
            text-center
            text-stone-800
            leading-relaxed
              "
      >
        {children}
      </div>
    </motion.div>
  );
}
