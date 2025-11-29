import React, { Suspense, useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Sphere,
  MeshDistortMaterial,
  Float,
  Environment,
  Stars,
} from "@react-three/drei";
import Tilt from "react-parallax-tilt";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hero3DScene() {
  const sphereRef = useRef();
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      title: "Study Abroad",
      desc: "Top universities guidance worldwide.",
      image: "/images/study.jpg",
      smallText:"Explore →",
      url:"https://launchedglobal.in/abroad"
    },
    {
      title: "Career Launchpad",
      desc: "Kickstart your dream career.",
      image: "/images/career.jpg",
      smallText:"Learn More →",
      url:"https://launchedglobal.in/mentorship-coures-online"
    },
    {
      title: "Professional Courses",
      desc: "Upskill with industry experts.",
      image: "/images/courses.jpg",
      smallText:"Start Now →",
      url:"https://launchedglobal.in/mentorship-coures-online"
    },
    {
      title: "Healthcare Jobs Abroad",
      desc: "Training & global placement.",
      image: "/images/health.jpg",
      smallText:"Apply →",
      url:"https://launchedglobal.in/work-abroad/nursing-jobs-germany-opportunities"
    },
  ];

  // Cursor follower
  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);


  useEffect(() => {
    gsap.from(".hero-text", { opacity: 0, y: 50, duration: 1, stagger: 0.3 });
  }, []);

  // Scroll-trigger 3D rotation
  useEffect(() => {
    if (!sphereRef.current) return;
    gsap.to(sphereRef.current.rotation, {
      y: Math.PI * 2,
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);




useEffect(() => {
  const interval = setInterval(() => {
    setActiveCard((prev) => (prev + 1) % cards.length);
  }, 3000); // every 3 seconds
  return () => clearInterval(interval);
}, []);


  return (
    <div className="relative w-full h-[100vh] hero-section overflow-hidden">

    
   {/* <div className="absolute inset-0 bg-black/40 z-10"></div> */}

     
    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 z-0"></div>
{/* <div className="absolute inset-0 bg-gradient-to-br 
from-black/80 via-black/70 to-black/60 z-0"></div> */}


     
      <Canvas
        style={{ position: "absolute", inset: 0 }}
        camera={{ position: [0, 0, 6], fov: 55 }}
          className="!z-0"
      >
        <Suspense fallback={null}>
          <Stars radius={100} depth={50} count={4000} factor={4} fade />
          <Float speed={2} rotationIntensity={2} floatIntensity={2}>
            <Sphere ref={sphereRef} args={[1.5, 64, 64]} position={[1, 0, -4]}>
              <MeshDistortMaterial
                color="#ff008c"
                // color="#0000EE"
                distort={0.5}
                speed={3}
                roughness={0.2}
              />
            </Sphere>
          </Float>
          <pointLight position={[4, 4, 2]} intensity={2} color="#ff2aa1" />
          <pointLight position={[-5, -3, 2]} intensity={2} color="#00c8ff" />
          <Environment preset="studio" />
          <OrbitControls enableZoom={false} enableRotate={false} />
        </Suspense>
      </Canvas>

  
      <div
        style={{
          position: "fixed",
          top: cursor.y,
          left: cursor.x,
          width: 25,
          height: 25,
          borderRadius: "50%",
          background: "linear-gradient(90deg, #ff00cc, #3333ff)",
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 15px #ff00cc, 0 0 30px #3333ff",
        //   mixBlendMode: "difference",
          zIndex: 20,
        }}
      ></div>

      
      <div className="absolute inset-0 z-[999999] pointer-events-auto flex justify-center items-center px-10 md:px-20">
        <div className="w-full max-w-6xl flex flex-col md:flex-row items-start md:items-center gap-16">

      
          <div className="space-y-6 flex-1 md:max-w-[45%]">
            <p className="text-red-400 font-semibold text-lg hero-text">
              🚀 Exclusively Curated Programs
            </p>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight hero-text text-white drop-shadow-2xl">
              India’s <span className="text-pink-500">#1</span> <br /> Career Accelerator
            </h1>

            <p className="text-gray-200 text-lg max-w-md hero-text drop-shadow-lg mb-0">
              Industry-leading training, internships, global placement support,
              and study-abroad guidance — all in one place.
            </p>

            <button
              onMouseMove={(e) => {
                const btn = e.target;
                const x = e.nativeEvent.offsetX - btn.offsetWidth / 2;
                const y = e.nativeEvent.offsetY - btn.offsetHeight / 2;
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
              }}
              onMouseLeave={(e) => (e.target.style.transform = "translate(0,0)")}
            className="mt-0 px-10 py-4 bg-pink-600 hover:bg-pink-500 text-white
rounded-2xl text-lg font-semibold shadow-xl backdrop-blur-sm relative z-20"

            >
              Start Your Journey
            </button>
          </div>

      
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full md:w-[50%]">
            {cards.map((card, i) => (
              <Tilt
                key={i}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                perspective={1000}
                transitionSpeed={400}
                 scale={activeCard === i ? 1.05 : 1}
                className="w-full"
              >
                <Card3D {...card}  isActive={i === activeCard}/>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// function Card3D({ title, desc, smallText, image, url }) {
//   return (
//     <a
//       href={url}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="group block cursor-pointer w-full h-48 rounded-xl overflow-hidden relative shadow-xl"
//     >
    
//       <img
//         src={image}
//         alt={title}
//         className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//       />

//       <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-all duration-500"></div>

//       <div className="absolute top-3 left-3 text-white text-sm font-bold opacity-100 group-hover:opacity-0 transition-opacity duration-300">
//         {smallText}
//       </div>

//       <div className="absolute inset-0 flex flex-col justify-center items-start p-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
//         <h3 className="text-xl font-bold flex items-center gap-2">
//           {title}
//           <span className="opacity-0 group-hover:opacity-100 transition-all duration-300">
//             ➜
//           </span>
//         </h3>
//         <p className="text-sm mt-1">{desc}</p>
//       </div>
//     </a>
//   );
// }
function Card3D({ title, desc, smallText, image, url, isActive }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block cursor-pointer w-full h-48 rounded-xl overflow-hidden relative shadow-xl`}
    >
      <img
        src={image}
        alt={title}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
          isActive ? "scale-105" : "scale-100"
        }`}
      />
      <div
        className={`absolute inset-0 transition-all duration-500 ${
          isActive ? "bg-black/60" : "bg-black/30"
        }`}
      ></div>
      <div
        className={`absolute top-3 left-3 text-white text-sm font-bold transition-opacity duration-300 ${
          isActive ? "opacity-0" : "opacity-100"
        }`}
      >
        {smallText}
      </div>
      <div
        className={`absolute inset-0 flex flex-col justify-center items-start p-4 text-white transition-all duration-500 ${
          isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h3 className="text-xl font-bold flex items-center gap-2">
          {title}
          <span
            className={`opacity-0 transition-all duration-300 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            ➜
          </span>
        </h3>
        <p className="text-sm mt-1">{desc}</p>
      </div>
    </a>
  );
}
