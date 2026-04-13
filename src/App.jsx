import React from "react";
import { About, Contact, Hero, Navbar, Skills, Projects } from "./components";
import StarsCanvas from "./components/canvas/Stars";

const App = () => {
  return (
    <div className='relative z-0 bg-primary'>
      <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center relative z-0'>
        <Navbar />
        <Hero />
        <StarsCanvas />
      </div>
      <About />
      <Skills />
      <Projects />
      <div className='relative z-0'>
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );
};

export default App;
