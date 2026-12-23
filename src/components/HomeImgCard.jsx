
"use client";

import { motion } from "motion/react";
import { useCursorFill } from "@/hooks/useCursorFill";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

function HomeImgCard({ item, fillColor = "#15803d" }) {
  const {
    cardRef,
    isHovered,
    mouseX,
    mouseY,
    handlePointerEnter,
    handlePointerLeave,
    updatePointer,
  } = useCursorFill();

  const Icon = item?.icon;

  return (
    <div className="relative">
      {/* Existing Card (keeps overflow-hidden for cursor fill & image zoom) */}
      <div
        ref={cardRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={updatePointer}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 overflow-hidden rounded-xl border border-neutral-500 bg-white cursor-pointer group"
      >
        {/* Cursor Fill */}
        <motion.span
          className="absolute w-42 h-42 md:w-52 md:h-52 rounded-full pointer-events-none z-0"
          style={{
            left: mouseX,
            top: mouseY,
            x: "-50%",
            y: "-50%",
            backgroundColor: fillColor,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: isHovered ? 5.5 : 0 }}
          transition={{
            duration: 0.65,
            ease: [0.8, 1, 0.76, 1],
          }}
        />

        {/* Card Content */}
        <div className="relative z-10">
          <div className="mt-1 flex justify-end px-2">
            <div className="overflow-hidden pl-3 pt-2">
              <ArrowUpRight
                size={25}
                className="text-neutral-400 group-hover:text-white transition-colors duration-300 animate-arrow-swap"
              />
            </div>
          </div>

          <div className="p-3 pt-0">
            <h3
              className={`text-sm font-normal transition-colors duration-300 ${isHovered ? "text-white" : "text-neutral-800"
                }`}
            >
              {item?.description}
            </h3>
            <span
              className={`text-sm font-semibold transition-colors duration-300 ${isHovered ? "text-white" : "text-neutral-900"
                }`}
            >
              {item.date}
            </span>

            <p
              className={`text-sm mt-4 leading-relaxed transition-colors duration-300 ${isHovered ? "text-white/80" : "text-neutral-500"
                }`}
            >
              {item.point}
            </p>
          </div>

          <div className="overflow-hidden">
            <Image
              src={item.img}
              alt={item.title}
              width={500}
              height={300}
              className="w-full h-auto group-hover:scale-110 transition-all duration-1000"
            />
          </div>
        </div>
      </div>

      {/* Left Corner 3D Lift Shadow (Now outside overflow-hidden) */}
      <div className="pointer-events-none absolute -bottom-1.5 left-2.5 z-0 h-3 w-2/5 -rotate-8 bg-slate-900/35 blur-xs transition-all duration-300" />

      {/* Right Corner 3D Lift Shadow (Now outside overflow-hidden) */}
      <div className="pointer-events-none absolute -bottom-1.5 right-2.5 z-0 h-3 w-2/5 rotate-8 bg-slate-900/35 blur-xs transition-all duration-300" />
    </div>

  );
}

export default HomeImgCard;
