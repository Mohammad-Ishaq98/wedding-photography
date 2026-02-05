"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQuoteLeft,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { Slide } from "@/types";

const slides: Slide[] = [
  {
    img: "/home/slider-1.png",
    text: "Showcasing your Big Day in \n a Memorable & Unforgettable way.",
    author: "Sarah & Luke",
  },
  {
    img: "/home/slider-2.png",
    text: "Capturing emotions that last forever \n Memorable & Unforgettable.",
    author: "Emily & James",
  },
];

const variants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 200 : -200,
    opacity: 0,
    position: "absolute",
  }),
  center: {
    x: 0,
    opacity: 1,
    position: "relative",
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -200 : 200,
    opacity: 0,
    position: "absolute",
  }),
};

export default function TestimonialSlider() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);

  const paginate = (dir: number) => {
    setIndex(([prev]) => {
      const newIndex = (prev + dir + slides.length) % slides.length;
      return [newIndex, dir];
    });
  };

  const slide = slides[index];

  return (
    <div className="relative">
      <div className="overflow-hidden h-[36rem] lg:h-[28.125rem]">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="grid grid-cols-12 max-lg:gap-y-[1rem] lg:gap-x-[.8rem] xl:gap-x-[3rem] items-center justify-center"
          >
            <div className="col-span-12 lg:col-start-2 xl:col-start-2 lg:col-span-6 xl:col-span-5 bg-white relative z-10">
              <div className="border-2 border-[#E9E1D9] text-center bg-white py-[0.5rem] lg:py-[2.5rem] xl:py-[6.2rem]">
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  className="mx-auto text-[#e3e3e3] text-[3.375rem]"
                />
                <p className="font-cormorant text-[0.8rem] lg:text-[1.75rem] text-gray-3 mt-[1.5rem] xl:mt-[4.5rem] mb-[1.5rem] xl:mb-[1.625rem] whitespace-pre-line">
                  {slide.text}
                </p>
                <p className="font-cormorant font-light text-[0.8rem] lg:text-[1.75rem] text-gray-1">
                  {slide.author}
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 xl:col-span-5">
              <div className="relative h-[20rem] lg:h-[28.125rem] lg:w-[20.62rem] xl:w-[28.125rem]">
                <Image
                  src={slide.img}
                  fill
                  alt="couple"
                  className="object-contain lg:object-cover"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        tabIndex={-1}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => paginate(-1)}
        className="absolute left-[1.5%] lg:left-[3.5%] top-[34%] lg:top-1/2 -translate-y-1/2"
      >
        <FontAwesomeIcon
          icon={faChevronLeft}
          className="w-10 h-10 text-primary bg-[#E9E1D9] p-[0.4rem] md:px-[0.5rem] md:py-[1rem]"
        />
      </button>

      <button
        type="button"
        tabIndex={-1}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => paginate(1)}
        className="absolute right-[1.5%] lg:right-[2.1%] xl:right-[3.5%] top-[34%] lg:top-1/2 -translate-y-1/2"
      >
        <FontAwesomeIcon
          icon={faChevronRight}
          className="w-10 h-10 text-primary bg-[#E9E1D9] p-[0.4rem] md:px-[0.5rem] md:py-[1rem]"
        />
      </button>
    </div>
  );
}
