"use client";

import { motion } from "motion/react";
import {
  fadeInLeft,
  fadeinBtT,
  fadeinTtB,
} from "@/utils/motionTransitions";

const VIEWPORT_ONCE = { once: false, amount: 0.5 };

export default function SectionHeader({
  tagline,
  heading,
  accent,
  subtitle,
  as: HeadingTag = "h2",
  align = "left",
  className = "",
}) {
  const isCenter = align === "center";
  const MotionHeading = HeadingTag === "h3" ? motion.h3 : motion.h2;

  return (
    <div className={`${isCenter ? "mx-auto max-w-2xl text-center" : ""} ${className}`}>
      {tagline && (
        <motion.p
          variants={fadeinTtB}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="tagline text-green-800"
        >
          {tagline}
        </motion.p>
      )}

      <MotionHeading
        variants={fadeinBtT}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className={
          HeadingTag === "h3"
            ? "h3 mt-2 font-semibold"
            : "mt-2 text-3xl font-semibold leading-tight sm:text-4xl"
        }
      >
        {heading}{" "}
        {accent && <span className="text-green-800">{accent}</span>}
      </MotionHeading>

      {subtitle && (
        <motion.p
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className={`subtitle mt-3 ${isCenter ? "mx-auto max-w-xl" : "max-w-xl"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}