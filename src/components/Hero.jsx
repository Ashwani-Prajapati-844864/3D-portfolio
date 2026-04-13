import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import RubiksCube from "./canvas/RubiksCube";
import Loader from "./Loader";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto overflow-hidden`}>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto sm:px-16 px-6 flex flex-row items-start gap-5`}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className='flex flex-col justify-center items-center mt-5'
        >
          <div className='w-5 h-5 rounded-full bg-neon-blue shadow-neon' />
          <div className='w-1 sm:h-80 h-40 blue-gradient' />
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: -100 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-white lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2 font-black">
            Hi, I'm <span className='text-neon-blue'>Ashwani</span>
          </h1>
          <p className="text-[#dfd9ff] font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] mt-2">
            I develop <span className="red-accent-text">3D visuals</span>, user <br className='sm:block hidden' />
            interfaces and web applications.
          </p>
        </motion.div>
      </div>

      <div className="absolute lg:inset-y-0 lg:right-0 bottom-0 w-full lg:w-1/2 lg:h-full h-[60%] z-[-1]">
        <Canvas>
          <Suspense fallback={<Loader />}>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f3ff" />
            <pointLight position={[-10, -10, -10]} intensity={1.5} color="#ff003c" />
            <RubiksCube />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

export default Hero;
