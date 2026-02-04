"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ApologyCard from "@/components/ApologyCard";
import { cardData } from "@/components/CardData";

export default function ApologyPage() {
  const [[step, direction], setStep] = useState<[number, number]>([0, 0]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showHint, setShowHint] = useState(true);


  const total = cardData.length;
  

  /* -------------------- NAVIGATION -------------------- */
  const next = () => {
    setStep(([s]) => [Math.min(s + 1, total - 1), 1]);
  };

  const prev = () => {
    setStep(([s]) => [Math.max(s - 1, 0), -1]);
  };

  const goTo = (index: number) => {
    if (index === step) return;
    setStep([index, index > step ? 1 : -1]);
  };

  /* -------------------- AUTO HIDE HINT -------------------- */
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 2500);
    return () => clearTimeout(t);
  }, []);

  /* -------------------- AUTO PAUSE AUDIO -------------------- */
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && audioRef.current) {
        audioRef.current.pause();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  /* -------------------- RENDER -------------------- */
  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col items-center justify-center">
      <div className="relative w-full max-w-md h-[420px]">

        

        {/* Card viewport */}
        <div className="relative h-[320px] px-4">
          <AnimatePresence mode="wait" custom={direction}>
            <ApologyCard
              key={cardData[step].id}
              direction={direction}
              onNext={step < total - 1 ? next : undefined}
              onPrev={step > 0 ? prev : undefined}
            >
              {cardData[step].content}
            </ApologyCard>
          </AnimatePresence>
        </div>

        {/* Progress dots (tap to jump) */}
        <div className="flex justify-center gap-3 mt-6">
          {cardData.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to card ${i + 1}`}
              className={`
                h-2.5 w-2.5 rounded-full transition-all duration-300
                ${i === step
                  ? "bg-emerald-600 scale-110"
                  : "bg-emerald-200 hover:bg-emerald-300"}
              `}
            />
          ))}
        </div>

        {/* Temporary swipe hint */}
        {showHint && (
          <p className="mt-4 text-center text-xs text-emerald-500 sm:hidden">
            Swipe or tap edges
          </p>
        )}
      </div>
    </div>
  );
}
