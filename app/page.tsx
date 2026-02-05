"use client";
import Image from "next/image";
import CustomButtons from "./component/CustomButtons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import TestimonialSlider from "./component/TestimonialSlider";
import CounterOnScroll from "./component/CounterOnScroll";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* home section start */}
      <section className="bg-[url('/home/home-bg.png')] bg-center bg-cover py-[8rem] md:py-[15rem] xl:py-[22.5rem]">
        <div className="heading_text text-center">
          <h1 className="font-ephesis text-[2rem] md:text-[2rem] xl:text-[4rem] text-primary font-extrabold mb-[0.5rem] xl:mb-[1.125rem]">
            Your Dream Wedding Awaits
          </h1>{" "}
          <br />
          <h1 className="font-cormorant text-[1.5rem] md:text-[3.5rem] xl:text-[5rem] font-semibold leading-10">
            Artistic Wedding Photography
          </h1>
        </div>
      </section>
      {/* home section end */}

      {/* award winning start */}
      <section className="bg-[#F3F3F3] pt-[3rem] xl:pt-[6.125rem] pb-[3rem] xl:pb-[7.5625rem]">
        <div className="content_wrapper flex flex-col items-center text-center">
          <img src="/home/branch.png" className="object-contain" />
          <p className="text-[0.8rem] lg:text-[1.75rem] text-primary font-[450px] font-raleway">
            AWARD WINNING PHOTOGRAPHY
          </p>
          <h2 className="text-gray-3 text-[1.5rem] lg:text-[3rem] xl:text-[4rem] font-cormorant">
            Showcasing your big day in a memorable{" "}
            <br className="hidden lg:inline-block" /> and unforgettable way.
          </h2>
        </div>
      </section>
      {/* award winning end */}

      {/* hello my name is start */}

      <section className="w-full sm:h-[65.5rem] md:h-[42.5rem] lg:h-[53.75rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 h-full">
          {/* LEFT — IMAGE */}
          <div className="relative h-[25rem] sm:h-[35rem] xl:h-full">
            <Image
              src="/home/Author-Bio-Photo.png"
              alt="Description"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* RIGHT — CONTENT */}
          <div className="flex h-full bg-white">
            <div className="text-center ml-[2rem] lg:ml-[3.8rem] mt-[2rem] lg:mt-[4.3125rem]">
              <div className="flex justify-center">
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  className="w-20 h-20 text-center text-[#e3e3e3]"
                />
              </div>

              {/* heart animation text */}

              <p className="font-cormorant text-[2rem] xl:text-[3rem] text-text-muted">
                Hello, My Name is{" "}
                <span className="relative inline-block align-middle">
                  {/* LEFT HEART */}
                  <motion.span
                    className="absolute left-1/2 -translate-x-[130%] z-0 text-red-400 rotate-[-25deg] z-40"
                    initial={{ y: "90%" }}
                    animate={{ y: ["90%", "15%", "15%", "90%", "90%"] }}
                    transition={{
                      duration: 3,
                      times: [0, 0.25, 0.5, 0.75, 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <FontAwesomeIcon
                      icon={faHeart}
                      className="text-[1.8rem] xl:text-[2.5rem]"
                    />
                  </motion.span>

                  {/* RIGHT HEART */}
                  <motion.span
                    className="absolute left-1/2 translate-x-[30%] z-0 text-red-400 rotate-[25deg] z-40"
                    initial={{ y: "90%" }}
                    animate={{ y: ["90%", "15%", "15%", "90%", "90%"] }}
                    transition={{
                      duration: 3,
                      times: [0, 0.25, 0.5, 0.75, 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.15, // slight offset feels more natural
                    }}
                  >
                    <FontAwesomeIcon
                      icon={faHeart}
                      className="text-[1.8rem] xl:text-[2.5rem]"
                    />
                  </motion.span>

                  {/* TEXT */}
                  <span className="relative z-10 px-1">Tessa</span>
                </span>
              </p>

              {/* heart animation text */}

              <p className="font-cormorant text-lg xl:text-[1.75rem] text-text-strong">
                Lorem ipsum dolor sit amet consectetur. Dignissim
                <br className="hidden lg:inline-block" /> consectetur tristique
                purus vehicula felis velit ac.
                <br className="hidden lg:inline-block" /> Tempus velit morbi
                accumsan id sit interdum lacus
                <br className="hidden lg:inline-block" /> turpis ac. Integer
                malesuada sagittis placerat eget
                <br className="hidden lg:inline-block" />
                <br />
                Lorem ipsum dolor sit amet consectetur. Dignissim
                <br className="hidden lg:inline-block" /> consectetur tristique
                purus vehicula felis velit ac
                <br className="hidden lg:inline-block" />. Tempus velit morbi
                accumsan id sit interdum lacus
                <br className="hidden lg:inline-block" /> turpis ac. Integer
                malesuada sagittis placerat.
              </p>

              <div className="img_wrap flex justify-center mt-[2.3125rem] mb-[3.125rem]">
                <img
                  src="/home/Flower-underline 1.png"
                  alt="flower"
                  className="object-contain"
                />
              </div>

              <p className="font-ephesis text-[2rem] lg:text-[3.75rem] text-gray-2">
                Tessa.M
              </p>

              <div
                className="
                flex justify-center"
              >
                <CustomButtons
                  title="Learn More"
                  btnType="submit"
                  containerStyles="
                  mt-[0.625rem]
                  max-xl:mt-[5rem]
                  max-md:mt-[2.5rem]
                  px-[1.3437rem]
                  py-[0.5625rem]
                  lg:px-[2.6875rem]
                  lg:py-[1.125rem]
                  font-cormorant
                  text-[0.8rem]
                  md:text-[1.75rem]
                  bg-[#E9E1D9]
                  hover:cursor-pointer
                  text-gray-2
                  "
                >
                  {" "}
                </CustomButtons>
              </div>
            </div>
            ...
          </div>
        </div>
      </section>

      {/* hello my name is end */}

      {/* services start */}
      <section className="py-[0.8rem] xl:py-[11.5rem]">
        {/* top  */}
        <div className="service_top text-center mb-[3rem]">
          <p className="font-raleway text-[0.8rem] lg:text-[1.75rem] mb-[0.25rem] text-primary">
            SERVICES
          </p>
          <h4 className="text-[2rem] lg:text-[4rem] font-cormorant text-text-soft">
            What I Offer
          </h4>
        </div>

        {/* bottom */}
        <div className="template">
          <div className="grid grid-cols-12 max-md:gap-y-5 gap-x-[0.5rem] lg:gap-x-[4.125rem]">
            <div className="col-span-12 md:col-span-4 lg:pt-[2.875rem] lg:pb-[2.25rem] bg-[#F8F8F8] flex justify-center items-center flex-col ">
              <div className="img_wrapper">
                <img
                  src="/home/what-i-do.png"
                  alt="flower"
                  className="object-contain"
                />
              </div>
              <div className="details text-center">
                <p className="font-ephesis text-[2rem] lg:text-[3.75rem] text-gray-6">
                  Wedding
                </p>
                <p className="font-cormorant text-gray-6 text-[1rem] lg:text-[1.5rem] mt-[2.0625rem]">
                  Per Session
                </p>
                <p className="font-cormorant text-gray-6 text-[2rem] lg:text-[3.125rem] font-light leading-[0.75]">
                  $2999
                </p>
              </div>
              <div className="btn_wrapper">
                <CustomButtons
                  title="Learn More"
                  btnType="submit"
                  containerStyles="
                  px-[1.8rem]
                  lg:px-[2.6875rem]
                  py-[0.8rem]
                  lg:py-[1.125rem]
                  mt-[3rem]
                  lg:mt-[2.6875rem]
                  font-cormorant
                  text-[1.2rem]
                  lg:text-[1.75rem]
                  text-gray-2
                  bg-[#E9E1D9]
                  hover:cursor-pointer
                "
                >
                  {" "}
                </CustomButtons>
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 pt-[2.875rem] pb-[2.25rem] bg-[#F8F8F8] flex justify-center items-center flex-col ">
              <div className="img_wrapper">
                <img
                  src="/home/what-i-do.png"
                  alt="flower"
                  className="object-contain"
                />
              </div>
              <div className="details text-center">
                <p className="font-ephesis text-[2rem] lg:text-[3.75rem] text-gray-6">
                  Wedding
                </p>
                <p className="font-cormorant text-gray-6 text-[1rem] lg:text-[1.5rem] mt-[2.0625rem]">
                  Per Session
                </p>
                <p className="font-cormorant text-gray-6 text-[2rem] lg:text-[3.125rem] font-light leading-[0.75]">
                  $2999
                </p>
              </div>
              <div className="btn_wrapper">
                <CustomButtons
                  title="Learn More"
                  btnType="submit"
                  containerStyles="
                  px-[1.8rem]
                  lg:px-[2.6875rem]
                  py-[0.8rem]
                  lg:py-[1.125rem]
                  mt-[3rem]
                  lg:mt-[2.6875rem]
                  font-cormorant
                  text-[1.2rem]
                  lg:text-[1.75rem]
                  text-gray-2
                  bg-[#E9E1D9]
                  hover:cursor-pointer
                "
                >
                  {" "}
                </CustomButtons>
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 pt-[2.875rem] pb-[2.25rem] bg-[#F8F8F8] flex justify-center items-center flex-col ">
              <div className="img_wrapper">
                <img
                  src="/home/what-i-do.png"
                  alt="flower"
                  className="object-contain"
                />
              </div>
              <div className="details text-center">
                <p className="font-ephesis text-[2rem] lg:text-[3.75rem] text-gray-6">
                  Wedding
                </p>
                <p className="font-cormorant text-gray-6 text-[2rem] lg:text-[3.125rem] mt-[2.0625rem]">
                  Per Session
                </p>
                <p className="font-cormorant text-gray-6 text-[2rem] lg:text-[3.125rem] font-light leading-[0.75]">
                  $2999
                </p>
              </div>
              <div className="btn_wrapper">
                <CustomButtons
                  title="Learn More"
                  btnType="submit"
                  containerStyles="
                  px-[1.8rem]
                  lg:px-[2.6875rem]
                  py-[0.8rem]
                  lg:py-[1.125rem]
                  mt-[3rem]
                  lg:mt-[2.6875rem]
                  font-cormorant
                  text-[1.2rem]
                  lg:text-[1.75rem]
                  text-gray-2
                  bg-[#E9E1D9]
                  hover:cursor-pointer
                "
                >
                  {" "}
                </CustomButtons>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* services end */}

      {/* Creative, Passionate, Artistic start */}
      <section className="bg-[#F8F8F8]">
        <div className="relative grid grid-cols-12">
          <div className="col-span-12 md:col-span-9 ">
            <div className="bg-[url('/home/couple-img.png')] bg-center bg-cover py-[22.3125rem] "></div>
          </div>

          <div className="absolute w-[72%] md:w-1/3 md:left-[58.333%] top-[77%] md:top-[69%] lg:top-[51.5%] -translate-y-1/2 z-10 p-[0.6875rem] bg-white/90">
            {/* description */}
            <div className="border-2 border-primary-dark border-solid text-center pt-[0.5rem] lg:pt-[1.625rem] pb-[0.5rem] lg:pb-[3.8125rem]">
              {/* img */}
              <div className="flex justify-center">
                <img
                  src="/home/passionate-flower.png"
                  alt=""
                  className="object-contain"
                />
              </div>
              <h3 className="relative inline-block font-ephesis text-[2rem] lg:text-[3.125rem] text-gray-700 mt-[1.1875rem] mb-[1rem] overflow-hidden">
                <span className="relative z-10">
                  Creative, Passionate, Artistic
                </span>

                {/* Shine layer */}
                <span className="absolute inset-0 z-20 pointer-events-none shine-mask" />
              </h3>

              <p className="font-cormorant text-[1.2rem] lg:text-[1.75rem] text-gray-1 font-light">
                Lorem ipsum dolor sit amet{" "}
                <br className="hidden lg:inline-block" /> consectetur. Dignissim{" "}
                <br className="hidden lg:inline-block" /> consectetur tristique
                purus <br className="hidden lg:inline-block" /> vehicula felis
                velit ac. <br className="hidden lg:inline-block" /> Tempus velit
                morbi accumsan{" "}
              </p>
            </div>
          </div>
        </div>
        {/* left img */}
      </section>
      {/* Creative, Passionate, Artistic end */}

      {/* portflio section start */}
      <section className="w-full pt-[3.6432rem] lg:pt-[6.6875rem] pb-[2rem] lg:pb-[5rem]">
        {/* top section */}
        <div className="text-center">
          <h3
            className="
          font-raleway text-lg md:text-[1.2rem] lg:text-[1.75rem]
          text-primary
          "
          >
            PORTFOLIO
          </h3>
          <h2
            className="
          font-cormorant text-lg md:text-[2.3rem] lg:text-[4rem]
          text-text-soft
          "
          >
            Featured Story
          </h2>
        </div>

        {/* bottom section */}
        <div className="template">
          <div className="grid grid-cols-12 items-center">
            {/* TEXT */}
            <div className="col-span-12 lg:col-span-4 max-sm:mt-[0.5rem] max-lg:mb-[1rem]">
              <h2
                className="
             font-cormorant
             font-semibold
             text-[2.5rem]
             lg:text-[7.5rem]
             text-primary-dark
            "
              >
                01
              </h2>
              <p
                className="
            font-ephesis
            text-[2rem]
            lg:text-[2.875rem]
            text-gray-6
            "
              >
                Ricardo & Michelle
              </p>
              <p
                className="
            font-cormorant 
            font-light
            text-base
            lg:text-[1.75rem]
            text-text-strong
            "
              >
                Lorem ipsum dolor sit amet consecte Dignissim consectetur
                tristique purus vehicula felis velit.
              </p>
            </div>

            {/* IMAGE 1 with LEFT MARGIN = GAP */}
            <div className="col-span-6 lg:col-span-4 ">
              <div className="img_wrap relative w-full h-[20rem] lg:h-[29.25rem]">
                <Image
                  src="/home/porfolio-1.png"
                  fill
                  alt="portfolio Image"
                  className="object-contain"
                />
              </div>
            </div>

            {/* IMAGE 2 */}
            <div className="col-span-6 lg:col-span-4 ml-2 lg:ml-[1.125rem]">
              <div className="img_wrap relative w-full h-[20rem] lg:h-[29.25rem]">
                <Image
                  src="/home/porfolio-2.png"
                  fill
                  alt="portfolio Image"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* portflio section end */}

      {/* client testimonial start */}
      <section className="">
        {/* top */}
        <div className="testimonial_top text-center mb-[1.375rem]">
          <h3 className="font-ephesis text-[2rem] lg:text-[4.375rem] text-gray-6">
            Client Testimonials
          </h3>
        </div>

        <div className="py-[0.5rem] lg:py-[4.875rem] bg-[#F8F8F8]">
          <div className="max-lg:mx-auto max-lg:px-12 template">
            {/* bottom */}
            <TestimonialSlider />
          </div>
        </div>
      </section>
      {/* client testimonial end */}

      {/* helping couple counter */}
      <section className="pt-[3rem] lg:pt-[6.125rem] pb-[3rem] lg:pb-[8.125rem]">
        {/* top */}
        <h3 className="font-cormorant text-center text-[1.4rem] lg:text-[2.5rem] text-black min-lg:text-wrap">
          {" "}
          HELPING COUPLES BRING TO LIFE{" "}
          <br className="hidden lg:inline-block" /> THEIR WEDDING DREAMS
        </h3>

        {/* bottom */}
        <div className="counter_section">
          <CounterOnScroll />
        </div>
      </section>
      {/* helping couple end */}

      {/* contact start */}
      <section className="pb-[6.8125rem]">
        <div className="bg-[#F8F8F8] template grid grid-cols-12 max-md:gap-y-[2rem] lg:gap-x-[4.0625rem] items-start">
          <div className="col-span-12 md:col-span-6 mt-[4.5rem] ml-[2.3125rem]">
            {/* form section */}
            <p className="font-raleway text-[1rem] lg:text-[1.75rem] font-medium text-primary mb-[0.625rem]">
              CONTACT
            </p>
            <p className="mb-[1rem] md:mb-[7.375rem] font-cormorant text-[1.5rem] md:text-[4rem] text-text-soft">
              Get in Touch
            </p>

            <form action="" className="flex flex-col">
              <input
                type="text"
                placeholder="NAME"
                className="py-[0.5rem] lg:py-[1rem] 
              border-b-2 border-[#E9E1D9]
              focus:outline-none text-[1rem] md:text-[1.75rem]
              text-black transition duration-300"
              />
              <input
                type="text"
                placeholder="EMAIL"
                className="py-[0.5rem] lg:py-[1rem] 
              border-b-2 border-[#E9E1D9]
              focus:outline-none text-[1rem] md:text-[1.75rem]
              text-black transition duration-300"
              />
              <textarea
                name=""
                id=""
                placeholder="MESSAGE"
                className="py-[0.5rem] lg:py-[1rem] 
              border-b-2 border-[#E9E1D9]
              focus:outline-none text-[1rem] md:text-[1.75rem]
              text-black transition duration-300"
                rows={4}
                cols={50}
              ></textarea>

              <button
                type="submit"
                className="mt-[1.8125rem] py-[0.6875rem] w-[11.5625rem] flex justify-center font-cormorant text-[1rem] md:text-[1.75rem] text-[#505050] bg-[#E9E1D9]"
              >
                Send
              </button>
            </form>
          </div>
          <div className="col-span-12 md:col-span-6 ">
            <div className="img_wrapper relative h-[20rem] md:h-[50.875rem] w-full">
              <Image
                src="/home/contact-img.png"
                fill
                alt="contact-img"
                className="object-contain md:object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      {/* contact end */}
    </>
  );
}
