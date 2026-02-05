"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

export default function CounterOnScroll() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="template text-center grid grid-cols-1 md:grid-cols-4 gap-[2rem] lg:gap-[6.1rem] items-center"
    >
      <div className="">
        <h3 className="font-playfair text-[4rem] lg:text-[8rem] text-primary leading-[1]">
          {isInView && <CountUp end={12} duration={5} />}
        </h3>
        <p className="font-ephesis text-[1.2rem] lg:text-[2.5rem] text-[#535353]">
          Years Experience
        </p>
      </div>

       <div className="">
        <h3 className="font-playfair text-[4rem] lg:text-[8rem] text-primary leading-[1]">
          {isInView && <CountUp end={10} duration={5} />}k
        </h3>
        <p className="font-ephesis text-[1.2rem] lg:text-[2.5rem] text-[#535353]">
          Photos Delivered
        </p>
      </div>

       <div className="">
        <h3 className="font-playfair text-[4rem] lg:text-[8rem] text-primary leading-[1]">
          {isInView && <CountUp end={300} duration={7} />}
        </h3>
        <p className="font-ephesis text-[1.2rem] lg:text-[2.5rem] text-[#535353]">
         Events Captured
        </p>
      </div>

       <div className="">
        <h3 className="font-playfair text-[4rem] lg:text-[8rem] text-primary leading-[1]">
          {isInView && <CountUp end={6} duration={10} />}
        </h3>
        <p className="font-ephesis text-[1.2rem] lg:text-[2.5rem] text-[#535353]">
          Awards
        </p>
      </div>
    </div>
  );
}
