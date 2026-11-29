

// 'use client';

// import { Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Suspense, useMemo, useRef, useState, useLayoutEffect } from "react";
// import { Loader2 } from "lucide-react";
// import * as THREE from "three";
// import gsap from "gsap";

// const Model = () => {
//   const { scene } = useGLTF("/models/logo.glb");
//   const modelRef = useRef<THREE.Group>(null);
//   const [spinning, setSpinning] = useState(true);

//   // GSAP animation on mount
//   useLayoutEffect(() => {
//     if (!modelRef.current) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         modelRef.current.scale,
//         { x: 0, y: 0, z: 0 },
//         {
//           x: 0.5,
//           y: 0.5,
//           z: 0.5,
//           duration: 2,
//           ease: "back.out(1.7)",
//         }
//       );

//       gsap.fromTo(
//         modelRef.current.position,
//         { y: -2 },
//         {
//           y: 0,
//           duration: 1.2,
//           ease: "power2.out",
//         }
//       );

//       gsap.fromTo(
//         modelRef.current.rotation,
//         { y: 0 },
//         {
//           y: Math.PI * 6, // Fast spin
//           duration: 2,
//           ease: "power4.out",
//           onComplete: () => {
//             modelRef.current.rotation.y = 0;
//             setSpinning(false);
//           },
//         }
//       );
//     }, modelRef);

//     return () => ctx.revert();
//   }, []);

//   // Optional continuous rotation after initial spin
//   useFrame((_, delta) => {
//     if (!spinning && modelRef.current) {
//       modelRef.current.rotation.y += delta * 0.2; // Slow idle rotation
//     }
//   });

//   return (
//     <group ref={modelRef} position={[0, 0, 0]} scale={[0.5, 0.5, 0.5]}>
//       <primitive object={scene} />
//     </group>
//   );
// };

// const LogoCanvas = () => {
//   const memoizedCanvas = useMemo(
//     () => (
//       <Canvas camera={{ position: [100, 40, 20], fov: 30 }} className="h-full w-full pointer-events-none">
//         <OrbitControls
//           enableZoom={false}
//           dampingFactor={0.05}
//           maxDistance={100}
//           minDistance={10}
//         />
//         <Suspense
//           fallback={
//             <Html>
//               <Loader2 className="w-10 h-10 animate-spin" />
//             </Html>
//           }
//         >
//           <ambientLight intensity={0.5} />
//           <directionalLight
//             position={[1, 1, 1]}
//             intensity={1}
//             castShadow
//             shadow-mapSize={1024}
//             shadow-camera-far={100}
//             shadow-camera-left={-10}
//             shadow-camera-right={10}
//             shadow-camera-top={10}
//             shadow-camera-bottom={-10}
//           />
//           <Environment preset="forest" />
//           <Model />
//         </Suspense>
//       </Canvas>
//     ),
//     []
//   );

//   return memoizedCanvas;
// };

// export default LogoCanvas;



'use client';

import { Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState, useLayoutEffect } from "react";
import { Loader2 } from "lucide-react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const Model = ({ triggerRef }) => {
  const { scene } = useGLTF("/models/logo.glb");
  const modelRef = useRef(null);

  useLayoutEffect(() => {
    if (!modelRef.current || !triggerRef?.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            modelRef.current.scale,
            { x: 0, y: 0, z: 0 },
            {
              x: 0.5,
              y: 0.5,
              z: 0.5,
              duration: 2,
              ease: "back.out(1.7)",
            }
          );

          gsap.fromTo(
            modelRef.current.position,
            { y: -2 },
            {
              y: 0,
              duration: 1.2,
              ease: "power2.out",
            }
          );

          gsap.fromTo(
            modelRef.current.rotation,
            { y: 0 },
            {
              y: Math.PI * 6,
              duration: 2,
              ease: "power4.out",
              onComplete: () => {
                modelRef.current.rotation.y = 0;
              },
            }
          );
        },
      });
    }, modelRef);

    return () => ctx.revert();
  }, [triggerRef]);

  useFrame((_, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={modelRef} position={[0, 0, 0]} scale={0.5}>
      <primitive object={scene} />
    </group>
  );
};

const LogoCanvas = () => {
  const parentRef = useRef(null);

  const memoizedCanvas = useMemo(
    () => (
      <Canvas camera={{ position: [100, 40, 20], fov: 30 }} className="h-full w-full pointer-events-none">
        <OrbitControls
          enableZoom={false}
          dampingFactor={0.05}
          maxDistance={100}
          minDistance={10}
        />
        <Suspense
          fallback={
            <Html>
              <Loader2 className="w-10 h-10 animate-spin" />
            </Html>
          }
        >
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[1, 1, 1]}
            intensity={1}
            castShadow
            shadow-mapSize={1024}
            shadow-camera-far={100}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <Environment preset="city" />
          <Model triggerRef={parentRef} />
        </Suspense>
      </Canvas>
    ),
    []
  );

  return (
    <div ref={parentRef} className="w-full h-full">
      {memoizedCanvas}
    </div>
  );
};

export default LogoCanvas