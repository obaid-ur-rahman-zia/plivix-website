// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import "./menu.css";
// import Link from "next/link";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import Image from "next/image";

// const menuLinks = [
//   { path: "/", label: "Home"},
//   { path: "/services", label: "Services" },
//   // { path: "/portfolio", label: "Portfolio" },
//   { path: "/internships", label: "Internships" },
//   { path: "/about", label: "About" },
//   { path: "/contact", label: "Contact" },
// ];

// const links = [
//   { label: "LinkedIn", link: "https://www.linkedin.com/company/plivix/ "},
//   { label: "Fiverr", link: "https://www.fiverr.com/s/xXoD2YQ"},
//   { label: "Upwork", link: "https://www.upwork.com/agencies/1814949357398654976/"},
//   { label: "Facebook", link: "https://www.facebook.com/profile.php?id=61578753765274"},
//   { label: "Instagram", link: "https://www.instagram.com/plivix.technologies/"},
// ]

// const Menu = () => {
//   const container = useRef();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const tl = useRef();

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   useGSAP(
//     () => {
//       gsap.set(".menu-link-item-holder", { y: 100 });

//       tl.current = gsap
//         .timeline({ paused: true })

//         .to(".menu-overlay", {
//           duration: 0.5,
//           clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
//           ease: "power1.inOut",
//         })
//         .to(".menu-link-item-holder", {
//           y: 0,
//           duration: 1.5,
//           stagger: 0.1,
//           ease: "elastic.inOut",
//           delay: -1,
//         });
//     },
//     { scope: container }
//   );

//   useEffect(() => {
//     if (isMenuOpen) {
//       tl.current.play();
//     } else {
//       tl.current.reverse();
//     }
//   }, [isMenuOpen]);

//   return (
//     <>
//       <div className="menu-container w-full px-4 md:px-20" ref={container}>
//         <div className="menu-bar">
//           <div className="menu-logo">
//             <Link href={"/"}>
//               <div className="h-16 w-16 flex items-center relative justify-center ml-5">
//                 <Image
//                   src={"/images/logo/logo-transparent-2.png"}
//                   alt="Logo"
//                   height={200}
//                   width={200}
//                   className="object-contain"
//                   priority
//                 />
//               </div>
//             </Link>
//           </div>
//           <div
//             className="menu-open flex gap-4 items-center"
//             onClick={toggleMenu}
//           >
//             <p className="uppercase mt-1 font-bold">Menu</p>
//             <button
//               className="relative w-8 h-8 flex flex-col justify-center items-center z-40"
//               onClick={() => setIsMenuOpen(true)}
//               aria-label="Toggle menu"
//             >
//               <span
//                 className={`block absolute h-[3px] bg-black rounded transition-all duration-300 ease-in-out
//             ${isMenuOpen ? "rotate-45 top-3.5 w-8" : "top-3 w-12"}`}
//               ></span>
//               <span
//                 className={`block absolute h-1 border-[1px] border-black rounded transition-all duration-300 ease-in-out
//             ${isMenuOpen ? "-rotate-45 top-3.5 w-8" : "top-5  w-12"}`}
//               ></span>
//             </button>
//           </div>
//         </div>
//         <div className="menu-overlay !bg-primary-white relative">
//           <div className="absolute hidden md:block z-40 size-96 -bottom-20 right-20">
//             <Image
//               src="/images/menu-3d.png"
//               alt="Boxes"
//               fill
//               className="object-contain hidden md:block custom-bounce-delay-2"
//             />
//           </div>
//           <div className="absolute hidden md:block z-40 size-52 top-10 left-10">
//             <Image
//               src="/images/3d-img-7.png"
//               alt="Boxes"
//               fill
//               className="object-contain hidden md:block custom-bounce-delay-2"
//               priority
//             />
//           </div>
//           <div className="menu-overlay-bar">
//             <div className="menu-logo">
//               <Link href={"/"}>Plivix</Link>
//             </div>
//             <div className="menu-close" onClick={() => setIsMenuOpen(false)}>
//               <p>Close</p>
//             </div>
//           </div>
//           <div className="menu-close-icon" onClick={() => setIsMenuOpen(false)}>
//             <p>&#x2715;</p>
//           </div>
//           <div className="menu-copy pl-3 gap-4">
//             <div className="menu-links">
//               {menuLinks.map((link, index) => (
//                 <div
//                   className="menu-link-item transition-all duration-700 hover:translate-x-20"
//                   key={index}
//                 >
//                   <div className="menu-link-item-holder">
//                     <Link
//                       href={link.path}
//                       className="menu-link !font-primary "
//                       onClick={toggleMenu}
//                     >
//                       {link.label}
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="menu-info gap-4 flex flex-col">
//               <div className="menu-info-col">
//                 {links.map((link, index) => (
//                   <Link href={link.link} key={index} target="_blank" className="hover:underline">{link.label} &#8599;</Link>
//                 ))}
//               </div>
//               <div className="menu-info-col text-black">
//                 <Link href={'mailto:contact@plivix-tech.com'} target="_blank" className="hover:underline">contact@plivix-tech.com</Link>
//                 <Link href={'https://wa.me/message/TY6LDH7EABFNL1'} target="_blank" className="hover:underline">+92 370 6014905</Link>
//               </div>
//             </div>
//           </div>
//           <div className="menu-preview hover:underline">
//             <p>View Showreel</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Menu;

"use client";
import React, { useEffect, useRef, useState } from "react";
import "./menu.css";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Button from "../common/Button";
import { supabase } from "@/lib/supabase/supabaseClient";
import UserAvatar from "../UserAvatar";

const menuLinks = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/internships", label: "Internships" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const links = [
  { label: "LinkedIn", link: "https://www.linkedin.com/company/plivix/" },
  { label: "Fiverr", link: "https://www.fiverr.com/s/xXoD2YQ" },
  {
    label: "Upwork",
    link: "https://www.upwork.com/agencies/1814949357398654976/",
  },
  {
    label: "Facebook",
    link: "https://www.facebook.com/profile.php?id=61578753765274",
  },
  {
    label: "Instagram",
    link: "https://www.instagram.com/plivix.technologies/",
  },
];

const {
  data: { user },
} = await supabase.auth.getUser();

console.log(user);

const handleLogout = async () => {
  await supabase.auth.signOut()
  window.location.reload()
}

const MenuBar = ({ toggleMenu, isMenuOpen }) => (
  <div className="menu-bar flex justify-between items-center">
    {/* Logo */}
    <div className="menu-logo">
      <Link href={"/"}>
        <div className="h-16 w-16 flex items-center relative justify-center ml-5">
          <Image
            src={"/images/logo/logo-transparent-2.png"}
            alt="Logo"
            height={200}
            width={200}
            className="object-contain"
            priority
          />
        </div>
      </Link>
    </div>

    {/* Menu Button */}
    <div className="menu-open flex gap-4 items-center">
      <button
        className="relative w-8 h-8 flex flex-col justify-center items-center z-40"
        aria-label="Toggle menu"
        onClick={toggleMenu}
      >
        <span
          className={`block absolute h-[3px] bg-black rounded transition-all duration-300 ease-in-out
          ${isMenuOpen ? "rotate-45 top-3.5 w-8" : "top-3 w-12"}`}
        ></span>
        <span
          className={`block absolute h-1 border-[1px] border-black rounded transition-all duration-300 ease-in-out
          ${isMenuOpen ? "-rotate-45 top-3.5 w-8" : "top-5  w-12"}`}
        ></span>
      </button>
      <p className="hidden md:block uppercase mt-1 font-bold" onClick={toggleMenu}>
        Menu
      </p>
      {!user ? (
        <div>
          <Button variant="glass" className="text-sm" link={"/auth"}>Login</Button>
        </div>
      ) : (
        <>
          <UserAvatar user={user} onLogout={handleLogout}/>
        </>
      )}
    </div>
  </div>
);

const Menu = () => {
  const container = useRef();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const tl = useRef();
  const scrollMenuRef = useRef();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // GSAP animation for overlay menu
  useGSAP(
    () => {
      gsap.set(".menu-link-item-holder", { y: 100 });

      tl.current = gsap
        .timeline({ paused: true })
        .to(".menu-overlay", {
          duration: 0.5,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power1.inOut",
        })
        .to(".menu-link-item-holder", {
          y: 0,
          duration: 1.5,
          stagger: 0.1,
          ease: "elastic.inOut",
          delay: -1,
        });
    },
    { scope: container }
  );

  // Show/hide scroll menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 && !hasScrolled) {
        setHasScrolled(true);
        gsap.fromTo(
          scrollMenuRef.current,
          { y: -100, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
        );
      } else if (window.scrollY <= 50 && hasScrolled) {
        setHasScrolled(false);
        gsap.to(scrollMenuRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasScrolled]);

  // Play/reverse overlay animation
  useEffect(() => {
    if (isMenuOpen) tl.current.play();
    else tl.current.reverse();
  }, [isMenuOpen]);

  return (
    <>
      {/* Main Menu */}
      <div className="menu-container w-[99%] px-4 md:px-20" ref={container}>
        <MenuBar toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />

        {/* Overlay Menu */}
        <div className="menu-overlay !bg-primary-white relative">
          <div className="menu-overlay-bar">
            <div className="menu-logo">
              <Link href={"/"}>Plivix</Link>
            </div>
            <div className="menu-close" onClick={() => setIsMenuOpen(false)}>
              <p>Close</p>
            </div>
          </div>

          <div className="menu-close-icon" onClick={() => setIsMenuOpen(false)}>
            <p>&#x2715;</p>
          </div>

          <div className="menu-copy pl-3 gap-4">
            <div className="menu-links">
              {menuLinks.map((link, index) => (
                <div
                  className="menu-link-item transition-all duration-700 hover:translate-x-20"
                  key={index}
                >
                  <div className="menu-link-item-holder">
                    <Link
                      href={link.path}
                      className="menu-link !font-primary"
                      onClick={toggleMenu}
                    >
                      {link.label}
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="menu-info gap-4 flex flex-col">
              <div className="menu-info-col">
                {links.map((link, index) => (
                  <Link
                    href={link.link}
                    key={index}
                    target="_blank"
                    className="hover:underline"
                  >
                    {link.label} &#8599;
                  </Link>
                ))}
              </div>
              <div className="menu-info-col text-black">
                <Link
                  href={"mailto:contact@plivix-tech.com"}
                  target="_blank"
                  className="hover:underline"
                >
                  contact@plivix-tech.com
                </Link>
                <Link
                  href={"https://wa.me/message/TY6LDH7EABFNL1"}
                  target="_blank"
                  className="hover:underline"
                >
                  +92 370 6014905
                </Link>
              </div>
            </div>
          </div>

          <div className="menu-preview hover:underline">
            <p>View Showreel</p>
          </div>
        </div>
      </div>

      {/* Scroll-triggered Menu */}
      <div
        ref={scrollMenuRef}
        className="fixed top-0 left-0 w-full bg-primary-white shadow-lg px-4 md:px-20"
        style={{ opacity: 0 }}
      >
        <MenuBar toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      </div>
    </>
  );
};

export default Menu;
