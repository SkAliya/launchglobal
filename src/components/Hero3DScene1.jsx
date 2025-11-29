
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Sphere,
  MeshDistortMaterial,
  Float,
  Environment,
  Stars,
  Html,
} from "@react-three/drei";
// import { useNavigate } from "react-router-dom";

export  function Hero3DScene() {
  // const navigate = useNavigate();

  const cards = [
    {
      title: "Study Abroad",
      desc: "Top universities guidance worldwide.",
      color: "from-pink-500 to-rose-500",
      route: "/study-abroad",
    },
    {
      title: "Career Launchpad",
      desc: "Kickstart your dream career.",
      color: "from-amber-400 to-orange-500",
      route: "/career-launchpad",
    },
    {
      title: "Professional Courses",
      desc: "Upskill with industry experts.",
      color: "from-blue-400 to-indigo-600",
      route: "/courses",
    },
    {
      title: "Healthcare Jobs Abroad",
      desc: "Training & global placement.",
      color: "from-violet-500 to-fuchsia-600",
      route: "/healthcare-jobs",
    },
  ];

  return (
    <div className="relative w-full h-[90vh] rounded-3xl overflow-hidden bg-black">
      {/* 3D Background */}
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
        <Suspense fallback={null}>
          {/* Stars */}
          <Stars radius={100} depth={50} count={4000} factor={4} fade />

          {/* Floating central sphere */}
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1.5, 64, 64]} position={[0, 0, -2]}>
              <MeshDistortMaterial
                color="#ff008c"
                distort={0.4}
                speed={2.5}
                roughness={0.2}
              />
            </Sphere>
          </Float>

          {/* Colored Light Sources */}
          <pointLight position={[4, 4, 2]} intensity={2} color="#ff2aa1" />
          <pointLight position={[-5, -3, 2]} intensity={2} color="#00c8ff" />

          <Environment preset="studio" />
          <OrbitControls enableZoom={false} enableRotate={false} />
        </Suspense>
      </Canvas>

      {/* HERO CONTENT */}
      <div className="absolute inset-0 z-20 text-white px-10 md:px-20 flex items-center">
        <div className="max-w-xl space-y-6">
          <p className="text-red-400 font-semibold text-lg">
            🚀 Exclusively Curated Programs
          </p>

          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">
            India’s <span className="text-pink-500">#1</span> <br />
            Career Accelerator
          </h1>

          <p className="text-gray-200 text-lg max-w-md">
            Industry-leading training, internships, global placement support,
            and study-abroad guidance — all in one place.
          </p>

          <button className="mt-4 px-10 py-4 bg-pink-600 hover:bg-pink-700 transition rounded-2xl text-lg font-semibold shadow-xl backdrop-blur-md bg-opacity-70">
            Start Your Journey
          </button>
        </div>

        {/* CARDS RIGHT SIDE */}
        <div className="ml-auto space-y-6 hidden md:block">
          {cards.map((card, i) => (
            <Card3D
              key={i}
              title={card.title}
              desc={card.desc}
              color={card.color}
              // onClick={() => navigate(card.route)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// --------------------------
// 3D Tilt Card Component
// --------------------------
function Card3D({ title, desc, color, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer w-80 p-6 rounded-2xl
                  bg-gradient-to-br ${color}
                  transform transition-all duration-300
                  hover:scale-[1.07] hover:-rotate-1
                  shadow-xl hover:shadow-[0_0_35px_rgba(255,255,255,0.6)]
                  relative overflow-hidden`}
    >
      {/* Shine line */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20
                      transition-all duration-500"
        style={{
          background:
            "linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent)",
          transform: "translateX(-200%) rotate(20deg)",
          animation: "shine 2s infinite",
        }}
      ></div>

      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="opacity-90 mt-2">{desc}</p>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-200%) rotate(20deg); }
          100% { transform: translateX(200%) rotate(20deg); }
        }
      `}</style>
    </div>
  );
}
