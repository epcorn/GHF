"use client";

import { useCallback, useRef, useState } from "react";
import { useMotionValue } from "motion/react";

export function useCursorFill() {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const updatePointer = useCallback(
    (e) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();

      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY],
  );

  const handlePointerEnter = (e) => {
    updatePointer(e);
    setIsHovered(true);
  };

  const handlePointerLeave = (e) => {
    updatePointer(e);
    setIsHovered(false);
  };

  return {
    cardRef,
    isHovered,
    mouseX,
    mouseY,
    handlePointerEnter,
    handlePointerLeave,
    updatePointer,
  };
}
