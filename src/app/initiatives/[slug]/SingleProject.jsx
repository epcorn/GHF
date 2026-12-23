'use client'

import projectData from "@/utils/projectData";
import Image from "next/image";
import { CheckCircle2, Heart, Sparkles } from "lucide-react";
import AnimatedCard from "@/components/AnimatedCard";
import { motion } from 'motion/react';
import { cardVariants, containerVariants, wordContainer, wordItem } from "@/utils/motionTransitions";
import HeaderSection from "@/components/HeaderSection";

const CARD_FILL_COLORS = [
  "#15803d",
  "#0284c7",
  "#d97706",
  "#7c3aed",
  "#dc2626",
  "#0d9488",
];

function SingleInitiative({ slug }) {
  const prj = projectData.projects[slug];
  const MotionCheckCircle2 = motion.create(CheckCircle2);

  if (!prj) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <h2 className="text-2xl font-semibold">Initiative not found</h2>
      </div>
    );
  }

  return (
    <div className="w-full pb-20">

      {/* HERO SECTION */}
      <section className="hidden relative w-full h-[65vh] min-h-100 overflow-hidden rounded z-10">
        <Image
          src={prj.img}
          alt={prj.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-red-800/40 to-red-950" />
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[90%] md:w-[95%] h-[75%] md:h-[83%] outline outline-[#8a8a8a] rounded-2xl" />


        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
          <span className="text-sm font-semibold tracking-[0.25em] uppercase text-white/80 mb-4">
            Our Initiatives
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight">
            {prj.title}
          </h1>

          <p className="text-white/80 text-lg md:text-xl mt-4 max-w-2xl">
            {prj.subheading}
          </p>

          <div className="w-16 h-1 bg-white mt-7 rounded-full" />
        </div>
      </section>

      {/* HERO SECTION */}
      <HeaderSection img={prj.img} title={prj.title} heading={"Our Initiatives"} subheading={prj.subheading} />


      {/* INTRODUCTION */}
      <section className="max-w-5xl mx-auto py-20 px-4 md:px-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-10 h-0.5 bg-neutral-900" />
          <span className="text-xs tracking-[0.25em] uppercase font-bold text-neutral-500">
            About The Initiative
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-neutral-900 mb-7">
          Creating opportunities. <br className="hidden md:block" />
          Changing lives.
        </h2>

        <p className="text-neutral-600 text-base md:text-lg leading-[1.9]">
          {prj.content}
        </p>
      </section>

      {/* OBJECTIVES */}
      <section className="bg-neutral-100 py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="text-xs tracking-[0.25em] uppercase font-bold text-neutral-500">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold mt-4">
              What We Aim To Achieve
            </h2>
            <p className="text-neutral-500 mt-3 max-w-xl">
              Our objectives guide every step we take towards creating
              meaningful and lasting change.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
            {prj.objectives?.map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                <span className="text-sm font-bold text-neutral-400 mt-1">
                  0{index + 1}
                </span>
                <div className="flex-1 border-b border-neutral-300 pb-6">
                  <p className="text-neutral-800 text-lg leading-relaxed">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEY INITIATIVES */}
      <section className="max-w-6xl mx-auto py-20 px-4 md:px-8">
        <div className="mb-12">
          <span className="text-xs tracking-[0.25em] uppercase font-bold text-neutral-500">
            Our Approach
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold mt-4">
            Key Initiatives
          </h2>
          <p className="text-neutral-500 mt-3 max-w-xl">
            Practical actions and dedicated efforts that bring our vision
            closer to reality.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: "some" }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {prj.keysInitiatives?.map((item, index) => (
            <motion.div key={index} variants={cardVariants}>
              <AnimatedCard
                item={item}
                fillColor={CARD_FILL_COLORS[index % CARD_FILL_COLORS.length]}
              />
            </motion.div>
          ))}
        </motion.div>

      </section>

      {/* IMPACT */}
      <section className="bg-neutral-900 text-white py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-xs tracking-[0.25em] uppercase font-bold text-neutral-400">
              Making A Difference
            </span>

            <h2 className="text-3xl md:text-5xl font-semibold mt-5 leading-tight">
              The Impact We Strive To Create
            </h2>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Every small step contributes to a larger change. We work
              towards building stronger individuals, empowered communities
              and a more hopeful future.
            </p>
          </div>

          <motion.div
            variants={wordContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: "some" }}
            className="space-y-6"
          >
            {prj.impacts?.map((impact, index) => (
              <motion.div
                key={index}
                variants={wordItem}
                className="flex items-start gap-4 border-b border-white/15 pb-5"
              >
                <MotionCheckCircle2
                  size={22}
                  initial={{ fill: "#000000", color: "#ffffff", scale: 0.9 }}
                  whileInView={{ fill: "#16a34a", color: "#ffffff", scale: 1 }}
                  viewport={{ once: false, amount: "some" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="mt-1 shrink-0"
                />
                <p className="text-lg leading-relaxed text-neutral-200">{impact}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* CLOSING BELIEF */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-24 text-center">
        <div className="flex justify-center mb-7">
          <motion.div initial={{ color: "black" }} className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center">
            <Heart size={25} className="text-neutral-900" />
          </motion.div>
        </div>

        <span className="text-xs tracking-[0.25em] uppercase font-bold text-neutral-400">
          Our Belief
        </span>

        <h2 className="text-2xl md:text-4xl font-semibold leading-relaxed mt-6 max-w-4xl mx-auto">
          {prj.belief}
        </h2>

        <div className="flex justify-center mt-8">
          <Sparkles size={22} className="text-neutral-400" />
        </div>
      </section>

    </div>
  );
}

export default SingleInitiative;
