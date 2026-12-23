"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import img1 from "@/assets/images/heroImg/img1.jpg";
import img2 from "@/assets/images/heroImg/img2.jpg";
import img3 from "@/assets/images/heroImg/img3.webp";
import logo from "@/assets/images/ghf-logo.jpeg";
import sarc from "@/assets/images/seva.jpg";
import HomeImgCard from "@/components/HomeImgCard";
import SectionHeader from "@/components/SectionHeader";
import TypeWriterEffect from "@/components/TypeWriterEffect";
import { homeAboutImgs, homeImg, VALUES } from "@/utils/Utils";
import visionMission from "@/utils/visionMission";
import {
  CARD_FILL_COLORS,
  cardVariants,
  containerVariants,
  fadeInLeft,
  fadeInRight,
  fadeinBtT,
  heroImgVariant,
  wordContainer,
  wordItem,
} from "@/utils/motionTransitions";
import HeaderSection from "@/components/HeaderSection";

const VIEWPORT_ONCE = { once: true, amount: "some" };

export default function Home() {
  const [hoveredId, setHoveredId] = useState(null);
  const imgs = [img1, img2, img3];
  return (
    <div className="bg text-neutral-900">
      {/* HERO BANNER */}
      <section className="hidden relative h-[60dvh] w-full overflow-hidden">
        <MotionDiv variants={heroImgVariant} className="h-full w-full">
          <Image
            src={sarc}
            alt="Giving Hope Foundation hero"
            width={1200}
            height={400}
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </MotionDiv>

        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#970c0c9f] via-[#96058a8c] to-transparent" />
        <div className="pointer-events-none absolute bottom-5 left-1/2 h-[75%] w-[90%] -translate-x-1/2 rounded-2xl outline outline-[#8a8a8a] md:h-[83%] md:w-[95%]" />
      </section>
      <HeaderSection img={imgs} isHome={true} />

      {/* BRAND INTRO & LOGO */}
      <section className="border-b border-neutral-200 bg-[#f4f7f2]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-24">
          <div className="lg:col-span-2">
            <motion.p
              variants={fadeinBtT}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="text-xl font-bold tracking-wide text-neutral-900 sm:text-3xl lg:text-5xl">
              GIVING HOPE FOUNDATION
            </motion.p>
            <motion.p
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-1 text-xs tracking-widest text-neutral-500 sm:text-sm">
              HOPE • HUMANITY • HARMONY
            </motion.p>
          </div>

          <div className="order-2 min-w-0 md:order-1">
            <p className="tagline mb-2.5 text-green-800 sm:mb-3">
              Together, We Can Make A Difference
            </p>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
              Bringing{" "}
              <span className="block min-h-[1.2em] text-green-800">
                <TypeWriterEffect
                  strings={[
                    "Hope To Life.",
                    "Humanity To Life.",
                    "Harmony To Life.",
                  ]}
                />
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-base lg:text-lg">
              The two gaps in the circle depicts readiness to expand, while the
              two colors depict our anchoring strength green for nature showing
              love and blue for the sky showing divine hope. The hands and the
              globe depict the collaborative strength while the sun is to depict
              there is always light after darkness, hope being the key to all
              forms of life.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/initiatives"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-green-900 sm:w-auto">
                Explore Our Work
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/about"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-green-800 hover:text-green-800 sm:w-auto">
                Discover Our Story
              </Link>
            </div>
          </div>

          <MotionDiv
            variants={cardVariants}
            className="relative order-1 h-60 overflow-hidden rounded-xl border border-neutral-200 bg-white p-4 sm:h-80 sm:p-6 md:order-2 lg:h-96">
            <div className="relative h-full w-full">
              <Image
                src={logo}
                alt="Giving Hope Foundation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <SectionHeader
            tagline="Who We Are"
            heading="A foundation built on"
            accent="hope."
            className="lg:col-span-5"
          />

          <MotionDiv
            variants={fadeInRight}
            className="space-y-4 leading-relaxed text-neutral-600 lg:col-span-7">
            <p className="text-lg font-medium text-neutral-800">
              A registered trust working unbiasedly, focusing on delivering hope
              through initiatives that improve sustainability and quality of
              life.
            </p>
            <p>
              We bring together technology, individuals and teams who work
              within their areas of knowledge and excellence to collaborate and
              deliver hope in more than just monetary ways. Through meaningful
              actions and collective efforts, we strive to make our nation
              stronger and make Indians proud.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:underline">
                Learn More About Us
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="border-y border-neutral-200 bg-[#f5f7f3] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              tagline="What We Do"
              heading="Turning Hope Into"
              accent="Action."
              subtitle="Our work spans different areas of human development, sustainability and community well-being."
            />

            <Link
              href="/initiatives"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-green-800 hover:underline">
              View All Initiatives
              <ArrowRight size={16} />
            </Link>
          </div>

          <MotionDiv
            variants={containerVariants}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeImg.map((hm, index) => (
              <motion.div key={hm.id} variants={cardVariants}>
                <HomeImgCard
                  item={hm}
                  fillColor={CARD_FILL_COLORS[index % CARD_FILL_COLORS.length]}
                />
              </motion.div>
            ))}
          </MotionDiv>
        </div>
      </section>

      {/* THE STORY BEHIND US */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="relative h-72 overflow-hidden rounded-xl border border-neutral-200 sm:h-96">
              <Image
                src={homeAboutImgs.img1.img1}
                alt="Giving Hope Foundation story"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-xl bg-green-800 p-5 text-white">
              <p className="text-base font-semibold">
                Hope is not just a feeling. It is an action.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <SectionHeader
              tagline="The Story Behind Us"
              heading="A vision that brings"
              accent="people together."
            />
            <p className="leading-relaxed text-neutral-600">
              Our hope story begins with second-generation entrepreneur Mr.
              Stelson Quadros, who, blessed with opportunities and
              self-empowered with hope, was driven by a purpose to bring
              together individuals and teams who wanted to give hope, touch
              lives and make the world a better place.
            </p>
            <p className="leading-relaxed text-neutral-600">
              This vision led him to establish a not-for-profit trust where
              different purposes could be achieved with the same zeal and
              agility, through an open and inclusive platform built to sustain
              ideas and collective efforts over time.
            </p>
            <p className="leading-relaxed text-neutral-600">
              His sibling Flavian and mother Stella Quadros have supported this
              mission, contributing their experience, networks and efforts to
              enrich the foundation&apos;s journey of bringing hope to many.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-green-800">
                Read Our Full Story
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE & VALUES */}
      <section className="border-y border-neutral-200 bg-[#f4f7f2] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            tagline="What Drives Us"
            heading="Our Purpose. Our Values."
            subtitle="We believe meaningful change happens when people, knowledge and compassion come together."
            align="center"
            as="h3"
            className="mb-12"
          />

          <MotionDiv
            variants={containerVariants}
            onMouseLeave={() => setHoveredId(null)}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ id, icon: Icon, title, text }) => (
              <motion.div
                key={id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredId(id)}
                className="relative rounded-xl border border-neutral-200 bg-white p-6">
                {hoveredId === id && (
                  <motion.div
                    layoutId="values-hover"
                    transition={{ type: "spring", stiffness: 380, damping: 32, duration:2 }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-gray-300/70"
                  />
                )}
                <div className="relative z-10">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-green-50">
                    <Icon size={22} className="text-green-800" />
                  </div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {text}
                  </p>
                </div>
              </motion.div>
            ))}
          </MotionDiv>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <SectionHeader
          tagline="Our Direction"
          heading="Vision And"
          accent="Mission."
          subtitle="Guided by purpose and compassion to create lasting opportunities for growth, dignity, and community well-being."
          as="h3"
          align="center"
          headingClassName="mb-4"
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visionMission.cards.map(({ id, text, Icon }, idx) => (
            <MotionDiv
              key={id}
              variants={idx % 2 !== 0 ? fadeInRight : fadeInLeft}
              className="card relative space-y-4 rounded-xl border border-neutral-400 bg-white p-7">
              <div className="inline-flex h-fit w-fit items-center justify-center rounded-lg bg-green-100 p-2 text-green-800">
                <Icon size={44} />
              </div>
              <p className="text-base leading-relaxed text-neutral-700">
                {text}
              </p>
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-green-900 px-6 py-16 text-center text-white lg:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-green-200">
            Be Part Of The Change
          </p>
          <motion.h2
            variants={wordContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: "some" }}
            className="mt-3 text-3xl font-semibold sm:text-5xl">
            <SpanMotion text="Together" /> <SpanMotion text="we" />{" "}
            <SpanMotion text="can" />{" "}
            <SpanMotion text="give" cls="text-green-200" />{" "}
            <SpanMotion text="Hope." cls="text-green-200" />
          </motion.h2>
          <p className="mt-4 text-base text-green-100/90 sm:text-lg">
            Every contribution, every idea and every helping hand can create a
            meaningful difference.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-100">
              Connect With Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SpanMotion({ text = "", cls = "" }) {
  return (
    <motion.span variants={wordItem} className={`inline-block ${cls}`}>
      {text}
    </motion.span>
  );
}

export function MotionDiv({
  variants,
  viewport = VIEWPORT_ONCE,
  className = "",
  classes = "",
  onMouseLeave,
  children,
}) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      onMouseLeave={onMouseLeave}
      className={`${className} ${classes}`.trim()}>
      {children}
    </motion.div>
  );
}
