"use client";
import Typewriter from "typewriter-effect";

function TypeWriterEffect({ strings = [] }) {
  return (
    <span className="inline-block min-w-[14ch] sm:min-w-[17ch] align-bottom text-green-800 whitespace-nowrap">
      <Typewriter
        options={{
          strings,
          autoStart: true,
          loop: true,
          delay: 75,
          deleteSpeed: 50,
          wrapperClassName: "inline",
          cursorClassName: "inline text-green-800",
        }}
      />
    </span>
  );
}

export default TypeWriterEffect;