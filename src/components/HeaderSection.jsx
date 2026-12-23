"use client";

import { MotionDiv } from "@/app/page";
import { heroImgVariant } from "@/utils/motionTransitions";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

function HeaderSection({ img, title, heading, subheading, isHome = false }) {
  const images = Array.isArray(img) ? img.filter(Boolean) : img ? [img] : [];
  const [currentIndex, setCurrentIndex] = useState(0);

  const safeIndex = images.length > 0 ? currentIndex % images.length : 0;


  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [images.length]);

  const activeImage = images[safeIndex];

  return (
    <section className="relative w-full h-[30dvh] md:h-[65vh] min-h-100 overflow-hidden rounded z-10">
      <MotionDiv variants={heroImgVariant} className="relative h-full w-full">
        {images.length <= 1 ? (
          activeImage && (
            <Image
              src={activeImage}
              alt={title || "Header banner"}
              fill
              priority
              loading="eager"
              sizes="100vw"
              className="object-cover"
            />
          )
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="absolute inset-0 h-full w-full"
            >
              <Image
                src={activeImage}
                alt={title ? `${title} ${currentIndex + 1}` : "Header banner"}
                fill
                priority={currentIndex === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        )}
      </MotionDiv>

      <div className="pointer-events-none absolute inset-0 bg-radial from-white/50 via-red-800/20 to-red-950/80" />
      <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 w-[90%] md:w-[95%] h-[75%] md:h-[83%] outline outline-[#8a8a8a] rounded-2xl" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
        {heading && (
          <span className="text-sm font-semibold tracking-[0.25em] uppercase text-white/80 mb-4">
            {heading}
          </span>
        )}

        {title && (
          <h1 className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight">
            {title}
          </h1>
        )}

        {subheading && (
          <p className="text-white/80 text-lg md:text-xl mt-4 max-w-2xl">
            {subheading}
          </p>
        )}

        {!isHome && <div className="w-16 h-1 bg-white mt-7 rounded-full" />}
      </div>

      {/* Optional subtle slide indicators when multiple images exist */}
      {images.length > 1 && (
        <div className="absolute bottom-8 right-8 md:right-16 z-20 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentIndex ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default HeaderSection;
