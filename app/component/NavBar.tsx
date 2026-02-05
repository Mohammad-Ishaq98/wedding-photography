"use client";
import NavLink from "./NavLink";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { NavBarProps } from "@/types";
const links = [
  { url: "/", title: "Home" },
  { url: "/purpose", title: "About" },
  { url: "/portfolio", title: "Services" },
  { url: "/contact", title: "Portfolio" },
  { url: "/contact", title: "Blog" },
  { url: "/contact", title: "Contact" },
];

const NavBar = ({ className = "" }: NavBarProps) => {
  const [open, setOpen] = useState(false);

  // menu slicing
  const leftLinks = links.slice(0, 3); // Home About Services
  const rightLinks = links.slice(3); // Portfolio Blog Contact

  return (
    <nav className={` ${className}`}>
      <div className="template">
        <div className="grid grid-cols-12 items-center w-full px-0 lg:px-0">
          {/* LEFT LINKS (Desktop) */}
          <div className="hidden lg:flex col-span-4 items-center gap-x-[4.375rem]">
            {leftLinks.map((link: any) => (
              <NavLink link={link} key={link.title} />
            ))}
          </div>

          {/* CENTER LOGO */}
          <Link
            href="/"
            className="col-span-6 lg:col-span-4 flex justify-center lg:justify-self-center"
          >
            <Image
              src="/home/logo.png"
              width={200}
              height={47}
              alt="Logo"
              className="object-contain"
            />
          </Link>

          {/* RIGHT LINKS (Desktop) */}
          <div className="hidden lg:flex col-span-4 items-center gap-x-[4.375rem] justify-end">
            {rightLinks.map((link: any) => (
              <NavLink link={link} key={link.title} />
            ))}
          </div>

          {/* HAMBURGER (Mobile) */}
          <div className="col-span-6 flex justify-end lg:hidden">
            <button
              onClick={() => setOpen(true)}
              className="relative w-8 h-8 flex flex-col justify-center items-center gap-2.5"
            >
              <span className="w-8 h-0.5 bg-black"></span>
              <span className="w-5 h-0.5 bg-black"></span>
              <span className="w-8 h-0.5 bg-black"></span>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {open && (
          <>
            {/* DARK OVERLAY (30%) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed top-0 right-0 w-[60%] lg:w-[30%] h-full bg-black z-40"
            />

            {/* SIDEBAR (80%) */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween" }}
              className="fixed top-0 left-0 w-[40%] lg:w-[80%] h-full bg-white z-50 p-6 flex flex-col"
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() => setOpen(false)}
                className="self-end mb-8 relative w-8 h-8"
              >
                <motion.span
                  initial={{ rotate: 0, y: 0 }}
                  animate={{ rotate: 45, y: 13 }}
                  className="absolute w-8 h-0.5 bg-black"
                />
                <motion.span
                  initial={{ rotate: 0, y: 0 }}
                  animate={{ rotate: -45, y: 12 }}
                  className="absolute w-8 h-0.5 bg-black"
                />
              </button>

              {/* MOBILE LINKS */}
              <div className="flex flex-col gap-6 text-sm lg:text-lg font-medium">
                {[...leftLinks, ...rightLinks].map((link: any) => (
                  <NavLink link={link} key={link.title} />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};





// const NavBar = () => {
//   const [open, setOpen] = useState(false);

//   // menu slicing
//   const leftLinks = links.slice(0, 3); // Home About Services
//   const rightLinks = links.slice(3); // Portfolio Blog Contact

//   return (
//     <nav className="bg-white/70 absolute top-0 left-0 z-50 w-full">
//       <div className="template">
//         <div className="grid grid-cols-12 items-center w-full px-0 lg:px-0">
//           {/* LEFT LINKS (Desktop) */}
//           <div className="hidden lg:flex col-span-4 items-center gap-x-[4.375rem]">
//             {leftLinks.map((link: any) => (
//               <NavLink link={link} key={link.title} />
//             ))}
//           </div>

//           {/* CENTER LOGO */}
//           <Link
//             href="/"
//             className="col-span-6 lg:col-span-4 flex justify-center lg:justify-self-center"
//           >
//             <Image
//               src="/home/logo.png"
//               width={200}
//               height={47}
//               alt="Logo"
//               className="object-contain"
//             />
//           </Link>

//           {/* RIGHT LINKS (Desktop) */}
//           <div className="hidden lg:flex col-span-4 items-center gap-x-[4.375rem] justify-end">
//             {rightLinks.map((link: any) => (
//               <NavLink link={link} key={link.title} />
//             ))}
//           </div>

//           {/* HAMBURGER (Mobile) */}
//           <div className="col-span-6 flex justify-end lg:hidden">
//             <button
//               onClick={() => setOpen(true)}
//               className="relative w-8 h-8 flex flex-col justify-center items-center gap-2.5"
//             >
//               <span className="w-8 h-0.5 bg-black"></span>
//               <span className="w-5 h-0.5 bg-black"></span>
//               <span className="w-8 h-0.5 bg-black"></span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* MOBILE SIDEBAR */}
//       <AnimatePresence>
//         {open && (
//           <>
//             {/* DARK OVERLAY (30%) */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 0.6 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setOpen(false)}
//               className="fixed top-0 right-0 w-[30%] h-full bg-black z-40"
//             />

//             {/* SIDEBAR (80%) */}
//             <motion.div
//               initial={{ x: "-100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "-100%" }}
//               transition={{ type: "tween" }}
//               className="fixed top-0 left-0 w-[80%] h-full bg-white z-50 p-6 flex flex-col"
//             >
//               {/* CLOSE BUTTON */}
//               <button
//                 onClick={() => setOpen(false)}
//                 className="self-end mb-8 relative w-8 h-8"
//               >
//                 <motion.span
//                   initial={{ rotate: 0, y: 0 }}
//                   animate={{ rotate: 45, y: 14 }}
//                   className="absolute w-8 h-0.5 bg-black"
//                 />
//                 <motion.span
//                   initial={{ rotate: 0, y: 0 }}
//                   animate={{ rotate: -45, y: 12 }}
//                   className="absolute w-8 h-0.5 bg-black"
//                 />
//               </button>

//               {/* MOBILE LINKS */}
//               <div className="flex flex-col gap-6 text-lg font-medium">
//                 {[...leftLinks, ...rightLinks].map((link: any) => (
//                   <NavLink link={link} key={link.title} />
//                 ))}
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };







export default NavBar;
