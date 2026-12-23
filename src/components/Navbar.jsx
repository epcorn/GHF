"use client";

import { navLinks } from "@/utils/Utils";
import Hamburger from "hamburger-react";
import { useEffect, useState } from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaLinkedin, FaX } from "react-icons/fa6";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { IoChevronDownOutline } from "react-icons/io5";
import Link from "next/link";

const socialLinks = [
  { id: "instagram", icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { id: "facebook", icon: FaFacebook, href: "https://facebook.com", label: "Facebook" },
  { id: "x", icon: FaX, href: "https://x.com", label: "X" },
  { id: "linkedin", icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const handleResize = (e) => {
      setIsDesktop(e.matches);
      if (e.matches) setIsOpen(false);
      else setHoveredId(null);
    };
    handleResize(media);
    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  useEffect(() => {
    const scrollFn = () => {
      setScrolled(window.scrollY > 50);
    };
    scrollFn();
    window.addEventListener("scroll", scrollFn, { passive: true });
    return () => window.removeEventListener("scroll", scrollFn);
  }, []);

  const useLightDropdownHeader = isOpen;
  const isFloatingPill = scrolled && !isOpen;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`fixed z-9999 inset-x-3 md:inset-x-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isFloatingPill && !useLightDropdownHeader
          ? "top-4 bg-neutral-900/45 backdrop-blur-md text-white rounded-full shadow-lg"
          : "top-0 bg-transparent backdrop-blur-none rounded-none shadow-none text-white"
          }`}
      >
        <nav
          className={`flex justify-between items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isFloatingPill && !useLightDropdownHeader
            ? "h-10 px-6"
            : "h-16 md:h-20 px-5"
            }`}
        >
          <Link
            href={'/'}
            className={`text-2xl font-semibold tracking-widest transition-colors duration-300 ${useLightDropdownHeader ? "text-neutral-900" : "text-white"
              }`}
            onClick={() => setIsOpen(false)}
          >
            {isDesktop ? 'Giving Hope Foundation' : "GHF"}
          </Link>

          <ul className="flex items-center gap-2">
            {socialLinks.map(({ id, icon: Icon, href, label }) => (
              <li key={id}>
                <div
                  aria-label={label}
                  className={`block text-lg p-2 border-transition cursor-pointer ${useLightDropdownHeader
                    ? "text-neutral-900 hover:bg-neutral-900 hover:text-white"
                    : "text-white hover:bg-white hover:text-neutral-900"
                    }`}
                >
                  <Icon />
                </div>
              </li>
            ))}

            <li
              className={
                useLightDropdownHeader ? "text-neutral-900" : "text-white"
              }
            >
              <Hamburger toggled={isOpen} toggle={setIsOpen} size={24} />
            </li>
          </ul>
        </nav>
      </div>

      <AnimatePresence mode="wait">
        {isOpen && (
          isDesktop ? (
            <NavDropdown
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              onClose={() => setIsOpen(false)}
            />
          ) : (
            <NavMobDropdown
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              onClose={() => setIsOpen(false)}
            />
          )
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;

function NavDropdown({ hoveredId, setHoveredId, onClose }) {
  const activeNav = navLinks.find((item) => item.id === hoveredId) || navLinks[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: -200 }}
      animate={{
        opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.72, 1, 0.86, 1] },
      }}
      exit={{
        opacity: 0, y: -200, transition: { duration: 0.25, ease: "easeOut" },
      }}
      className="fixed inset-0 top-0 w-full h-dvh pt-20 bg-white text-neutral-900 shadow-2xl z-9998 overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto px-6 pt-6 pb-10">

        <ul className="grid grid-cols-2 pt-5 px-12 sm:grid-cols-3 md:grid-cols-6 gap-6 border-y border-neutral-800 relative">
          {navLinks.map((nav) => {
            const isHovered = activeNav?.id === nav.id;

            return (
              <li
                key={nav.id}
                onMouseEnter={() => setHoveredId(nav.id)}
                className="relative cursor-pointer pb-5"
              >
                <div
                  // onClick={onClose}
                  className="block"
                >
                  <p
                    className={`text-lg w-[8ch] leading-snug font-semibold transition-colors ${isHovered ? "text-neutral-950 border-b" : "text-neutral-400 hover:text-neutral-700"
                      }`}
                  >
                    {nav.name}
                  </p>

                 <StaggredTextReveal textArr={nav.label} isHovered={isHovered}/>

                </div>

                {isHovered && (
                  <motion.div
                    layoutId="pill"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 35,
                    }}
                    className="h-2 w-full bg-neutral-900 rounded-full absolute -bottom-1 left-0"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <AnimatePresence mode="wait">
          {activeNav?.childrens?.length > 0 && (
            <motion.div
              key={activeNav.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="pt-8"
            >
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5">
                {activeNav?.childrens?.map((ch) => (
                  <li key={ch.id} className="group">
                    <Link
                      href={`/initiatives/${ch.name}`}
                      onClick={onClose}
                      className="block"
                    >
                      {ch?.img &&
                        <div className="overflow-hidden rounded-md bg-neutral-100 aspect-video shadow-xs">
                          <Image
                            src={ch?.img}
                            alt={ch.title}
                            width={220}
                            height={124}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>}
                      <p className="text-xs font-medium text-neutral-800 mt-2.5 leading-snug group-hover:text-neutral-950">
                        {ch.title || ch.name}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function NavMobDropdown({ hoveredId, setHoveredId, onClose }) {


  return (
    <motion.div initial={{ opacity: 1, height: 0, y: -420 }}
      animate={{
        opacity: 1, y: 0, height: '100dvh', transition: { duration: 0.7, },
      }}
      exit={{
        opacity: 0, y: -420, height: 0, transition: { duration: 0.75, ease: "easeOut" },
      }} className="max-w-[50%] w-full h-dvh text-black bg-white fixed top-20 right-0 z-999" >

      <ul className="pt-8 px-3 text-xl space-y-3"
        onMouseLeave={() => setHoveredId()}>
        {navLinks.map((nav) => {
          const isHovered = hoveredId === nav.id;

          return (
            <li
              key={nav.id}
              onClick={() => setHoveredId(isHovered ? null : nav.id)}
              onMouseEnter={() => setHoveredId(isHovered ? null : nav.id)}
            >
              <div className="flex justify-between items-center py-2 px-2 cursor-pointer">
                <span>{nav.name}</span>
                <motion.span
                  animate={{ rotate: isHovered ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <IoChevronDownOutline />
                </motion.span>
              </div>

              <AnimatePresence>
                {isHovered && nav.childrens?.length > 0 && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="bg-gray-50 px-4 text-base overflow-hidden"
                  >
                    {nav.childrens.map((ch) => (
                      <li key={`/initiatives/${ch.id}`} className="py-2 border-b border-gray-200 last:border-0">
                        <Link
                          href={ch.name}
                          onClick={onClose}
                          className="flex items-center gap-3"
                        >
                          <Image
                            src={ch.img}
                            alt={ch.name || ch.title}
                            width={55}
                            height={40}
                            className="rounded object-cover"
                          />
                          <span>{ch.title || ch.name}</span>
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <ul className="flex items-center gap-2 justify-center border-t mb-auto">
        {socialLinks.map(({ id, icon: Icon, href, label }) => (
          <li key={id}>
            <Link
              href={href}
              className={`block text-lg p-2 border-transition cursor-pointer "text-neutral-800 hover:bg-neutral-900 hover:text-white"
                
                }`}
            >
              <Icon />
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function StaggredTextReveal({ textArr, isHovered, }) {
  if (!textArr && !isHovered) return null;
  return (
    <p
      className={`text-xs leading-relaxed mt-2 flex flex-wrap gap-x-1 ${isHovered ? "pointer-events-auto" : "pointer-events-none"
        }`}
    >
      {textArr.split(" ").map((word, idx) => (
        <span
          key={idx}
          style={{ transitionDelay: isHovered ? `${idx * 80}ms` : "0ms" }}
          className={`inline-block transition-all duration-300 ease-out ${isHovered
            ? "opacity-100 translate-y-0 text-neutral-600"
            : "opacity-0 -translate-y-2 text-neutral-400"
            }`}
        >
          {word}
        </span>
      ))}
    </p>
  )
}