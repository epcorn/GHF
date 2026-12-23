
"use client";

import { motion } from "motion/react";
import { useCursorFill } from "@/hooks/useCursorFill";

function AnimatedCard({ item, fillColor = "#15803d" }) {
  const {
    cardRef,
    isHovered,
    mouseX,
    mouseY,
    handlePointerEnter,
    handlePointerLeave,
    updatePointer,
  } = useCursorFill();

  const Icon = item.icon;

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={updatePointer}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-xl border border-dashed border-neutral-400 bg-white p-7 h-full cursor-pointer group"
    >
      {/* Cursor Fill */}
      <motion.span
        className="absolute w-32 h-32 rounded-full pointer-events-none z-0"
        style={{
          left: mouseX,
          top: mouseY,
          x: "-50%",
          y: "-50%",
          backgroundColor: fillColor,
        }}
        initial={{ scale: 0 }}
        animate={{ scale: isHovered ? 3.5 : 0 }}
        transition={{
          duration: 0.65,
          ease: [0.8, 1, 0.76, 1],
        }}
      />

      {/* Card Content */}
      <div className="relative z-10">
        {Icon && (
          <Icon
            size={28}
            className={`mb-8 transition-colors duration-300 ${isHovered ? "text-white" : "text-neutral-900"
              }`}
          />
        )}

        <h3
          className={`text-xl font-semibold transition-colors duration-300 ${isHovered ? "text-white" : "text-neutral-900"
            }`}
        >
          {item.key}
        </h3>

        <p
          className={`text-sm mt-4 leading-relaxed transition-colors duration-300 ${isHovered ? "text-white/80" : "text-neutral-500"
            }`}
        >
          {item.point}
        </p>
      </div>
    </div>
  );
}

export default AnimatedCard;
