import React from "react";
import { motion } from "framer-motion";
import { skills } from "../constants";

const Skills = () => {
  return (
    <section id="skills" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-widest text-center">What I know</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center">Skills.</h2>
      </motion.div>

      <div className='mt-20 flex flex-wrap gap-10 justify-center'>
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, rotateY: 15, rotateX: 15 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-28 h-28 flex flex-col items-center justify-center glassmorphism rounded-xl shadow-card cursor-pointer border border-white/10 hover:border-neon-blue transition-all duration-300"
          >
            <img src={skill.icon} alt={skill.name} className="w-12 h-12 object-contain mb-2" />
            <p className="text-white text-[12px] font-medium text-center px-2">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
