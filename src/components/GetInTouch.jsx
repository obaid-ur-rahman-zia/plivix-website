// "use client";
// import { Globe, Heart, Star, Zap } from "lucide-react";
// import React, { useState, useEffect, useRef } from "react";


// // Custom hook for intersection observer
// const useIntersectionObserver = (options = {}) => {
//   const [isIntersecting, setIsIntersecting] = useState(false);
//   const elementRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsIntersecting(entry.isIntersecting);
//       },
//       { threshold: 0.3, ...options }
//     );
    
//     const currentElement = elementRef.current;
//     if (currentElement) {
//       observer.observe(currentElement);
//     }

//     return () => {
//       if (currentElement) {
//         observer.unobserve(currentElement);
//       }
//     };
//   }, [options]);
  
//   return [elementRef, isIntersecting];
// };

// // Animated counter component
// const AnimatedCounter = ({
//   endValue,
//   suffix = "",
//   duration = 2000,
//   isVisible,
// }) => {
//   const [currentValue, setCurrentValue] = useState(0);

//   useEffect(() => {
//     if (!isVisible) return;
    
//     let startTime = null;
//     const startValue = 0;
//     const change = parseInt(endValue) - startValue;
    
//     const animateCount = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
      
//       // Easing function for smooth animation (ease-out)
//       const easeOutQuart = 1 - Math.pow(1 - progress, 4);
//       const currentCount = Math.round(startValue + change * easeOutQuart);
      
//       setCurrentValue(currentCount);
      
//       if (progress < 1) {
//         requestAnimationFrame(animateCount);
//       }
//     };
    
//     requestAnimationFrame(animateCount);
//   }, [endValue, duration, isVisible]);
  
//   return (
//     <span className="text-3xl text-white !font-primary tracking-wider">
//       {currentValue}
//       {suffix}
//     </span>
//   );
// };

// const GetInTouch = ({
//   sectionName = "Get In Touch",
//   sectionDescription = "Ready to bring your vision to life? Let's create something amazing together.",
//   sectionStats
// }) => {
//   const [sectionRef, isVisible] = useIntersectionObserver();
//   const [stats, setStats] = useState([
//     { icon: Globe, value: "20", suffix: "+", label: "Projects Completed" },
//     { icon: Heart, value: "98", suffix: "%", label: "Client Satisfaction" },
//     { icon: Zap, value: "24", suffix: "/7", label: "Support Available" },
//     { icon: Star, value: "4", suffix: ".9", label: "Average Rating" },
//   ]);

//   useEffect(()=> {
//     if(sectionStats) {
//       setStats(sectionStats)
//     }
//   }, [])

//   return (
//     <section
//       ref={sectionRef}
//       className="relative overflow-hidden -z-10 bg-gradient-to-br from-primary via-dark-blue to-dark-blue text-white"
//     >
//       <div className="absolute inset-0 bg-black opacity-20"></div>
//       <div className="absolute inset-0 bg-gradient-to-r from-primary to-dark-blue opacity-20"></div>

//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary opacity-10 rounded-full blur-3xl animate-pulse"></div>
//         <div
//           className="absolute -bottom-8 -left-8 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl animate-pulse"
//           style={{ animationDelay: "1000ms" }}
//         ></div>
//         <div
//           className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary opacity-10 rounded-full blur-3xl animate-pulse"
//           style={{ animationDelay: "500ms" }}
//         ></div>
//       </div>

//       <div className="relative z-0 max-w-7xl mx-auto px-6 py-24">
//         <div className="text-center space-y-8">
//           <div className="space-y-4">
//             <h1 className="text-5xl !font-primary md:text-7xl bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent leading-tight">
//               {sectionName}
//             </h1>
//             <p className="text-xl md:text-2xl text-primary-white max-w-3xl mx-auto leading-relaxed">
//               {sectionDescription}
//             </p>
//           </div>

//           {/* Stats with Animation */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
//             {stats.map(({ icon: Icon, value, suffix, label }, index) => (
//               <div
//                 key={index}
//                 className="text-center space-y-2 group transform transition-all duration-500 hover:scale-105"
//                 style={{
//                   animationDelay: `${index * 200}ms`,
//                   opacity: isVisible ? 1 : 0,
//                   transform: isVisible ? "translateY(0)" : "translateY(30px)",
//                   transition: `all 0.6s ease-out ${index * 0.1}s`,
//                 }}
//               >
//                 {Icon && (
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-10 backdrop-blur-sm rounded-full mb-4 group-hover:scale-110 group-hover:bg-opacity-20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-white/20">
//                   <Icon className="w-8 h-8 text-black group-hover:text-dark-blue transition-colors duration-300" />
//                 </div>
//                 )}
//                 <div className="space-y-1">
//                   <AnimatedCounter
//                     endValue={value}
//                     suffix={suffix}
//                     duration={2000}
//                     isVisible={isVisible}
//                   />
//                   <div className="text-sm text-gray-300 font-medium tracking-wide">
//                     {label}
//                   </div>
//                 </div>

//                 {/* Animated progress bar underneath */}
//                 <div className="mx-auto w-12 h-1 bg-white bg-opacity-20 rounded-full overflow-hidden">
//                   <div
//                     className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transform origin-left transition-transform duration-1000 ease-out"
//                     style={{
//                       transform: isVisible ? "scaleX(1)" : "scaleX(0)",
//                       transitionDelay: `${index * 0.2 + 0.5}s`,
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Additional floating animation elements */}
//           <div className="relative mt-16">
//             {[...Array(6)].map((_, i) => (
//               <div
//                 key={i}
//                 className="absolute w-2 h-2 bg-white rounded-full opacity-30 animate-pulse"
//                 style={{
//                   left: `${20 + i * 12}%`,
//                   top: `${Math.random() * 100}px`,
//                   animationDelay: `${i * 0.5}s`,
//                   animationDuration: `${2 + Math.random() * 2}s`,
//                 }}
//               ></div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GetInTouch;

"use client";
import { Globe, Heart, Star, Zap } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// Custom hook for intersection observer
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.3, ...options }
    );

    const currentElement = elementRef.current;
    if (currentElement) observer.observe(currentElement);

    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, [options]);

  return [elementRef, isIntersecting];
};

// Animated counter
const AnimatedCounter = ({ endValue, suffix = "", duration = 2000, isVisible }) => {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const startValue = 0;
    const change = parseInt(endValue) - startValue;

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.round(startValue + change * easeOutQuart);

      setCurrentValue(currentCount);

      if (progress < 1) requestAnimationFrame(animateCount);
    };

    requestAnimationFrame(animateCount);
  }, [endValue, duration, isVisible]);

  return (
    <span className="text-3xl text-white !font-primary tracking-wider">
      {currentValue}
      {suffix}
    </span>
  );
};

const GetInTouch = ({
  sectionName = "Get In Touch",
  sectionDescription = "Ready to bring your vision to life? Let's create something amazing together.",
  sectionStats,
}) => {
  const [sectionRef, isVisible] = useIntersectionObserver();
  const [stats, setStats] = useState([
    { icon: Star, value: "42", suffix: "+", label: "Production Systems Shipped" },
    { icon: Globe, value: "11", suffix: "", label: "Countries of Clients" },
    { icon: Zap, value: "97", suffix: "", label: "Average Lighthouse Score" },
    { icon: Heart, value: "18", suffix: "", label: "AI Workflows in Production" },
  ]);

  // Store random positions for floating dots (client-side only)
  const [floatingDots, setFloatingDots] = useState([]);

  useEffect(() => {
    if (sectionStats) setStats(sectionStats);

    // Generate random dot positions once on mount
    const dots = [...Array(6)].map((_, i) => ({
      left: `${20 + i * 12}%`,
      top: `${Math.floor(Math.random() * 100)}px`,
      delay: `${i * 0.5}s`,
      duration: `${2 + Math.random() * 2}s`,
    }));
    setFloatingDots(dots);
  }, [sectionStats]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden -z-10 bg-gradient-to-br from-primary via-dark-blue to-dark-blue text-white"
    >
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-dark-blue opacity-20"></div>

      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary opacity-10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-8 -left-8 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1000ms" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary opacity-10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "500ms" }}
        ></div>
      </div>

      <div className="relative z-0 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl !font-primary md:text-7xl bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent leading-tight">
              {sectionName}
            </h1>
            <p className="text-xl md:text-2xl text-primary-white max-w-3xl mx-auto leading-relaxed">
              {sectionDescription}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {stats.map(({ icon: Icon, value, suffix, label }, index) => (
              <div
                key={index}
                className="text-center space-y-2 group transform transition-all duration-500 hover:scale-105"
                style={{
                  animationDelay: `${index * 200}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s ease-out ${index * 0.1}s`,
                }}
              >
                {Icon && (
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-10 backdrop-blur-sm rounded-full mb-4 group-hover:scale-110 group-hover:bg-opacity-20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-white/20">
                    <Icon className="w-8 h-8 text-black group-hover:text-dark-blue transition-colors duration-300" />
                  </div>
                )}
                <div className="space-y-1">
                  <AnimatedCounter
                    endValue={value}
                    suffix={suffix}
                    duration={2000}
                    isVisible={isVisible}
                  />
                  <div className="text-sm text-gray-300 font-medium tracking-wide">
                    {label}
                  </div>
                </div>
                <div className="mx-auto w-12 h-1 bg-white bg-opacity-20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transform origin-left transition-transform duration-1000 ease-out"
                    style={{
                      transform: isVisible ? "scaleX(1)" : "scaleX(0)",
                      transitionDelay: `${index * 0.2 + 0.5}s`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating dots - rendered after mount */}
          <div className="relative mt-16">
            {floatingDots.map((dot, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full opacity-30 animate-pulse"
                style={{
                  left: dot.left,
                  top: dot.top,
                  animationDelay: dot.delay,
                  animationDuration: dot.duration,
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
