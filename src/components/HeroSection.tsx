import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Briefcase, Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { GlobePulse } from './ui/cobe-globe-pulse';
import MotionButton from './ui/motion-button';
import { IconBar, IconBarItem } from './ui/icon-bar';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center md:items-center gap-12 md:gap-8">
        
        {/* Left Column: Text Content */}
        <motion.div
          className="flex flex-col gap-4 w-full md:w-[55%]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="flex items-center gap-2 text-zinc-400 mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="h-[2px] w-5 bg-amber-500"></div>
            <span>Hello, my name is</span>
          </motion.div>

          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-gradient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Partha.
          </motion.h1>

          <motion.div
            className="text-2xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-4 text-zinc-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <TypeAnimation
              sequence={[
                'Web Developer',
                1000,
                'UI/UX Designer',
                1000,
                'Full-Stack Engineer',
                1000,
                'Problem Solver',
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p 
            className="text-lg md:text-xl text-zinc-400 max-w-xl mt-4 md:mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            I craft slick digital stuff — currently brewing full-stack apps that vibe on every screen.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4 mt-6 md:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <MotionButton 
              label="View My Work" 
              href="#projects" 
              icon={<Briefcase size={20} />} 
              target="_self"
            />
            <MotionButton 
              label="Contact Me" 
              href="#contact" 
              icon={<Mail size={20} />} 
              target="_self"
            />
          </motion.div>
          
          {/* Social Icons - IconBar */}
          <motion.div 
            className="hidden md:flex mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            <IconBar>
              <IconBarItem 
                icon={Linkedin} 
                label="LinkedIn"
                onClick={() => window.open('https://www.linkedin.com/in/partha-jyoti-cheleng-307040130/', '_blank')}
              />
              <IconBarItem 
                icon={Github} 
                label="GitHub"
                onClick={() => window.open('https://github.com/ParthaCheleng', '_blank')}
              />
              <IconBarItem 
                icon={Twitter} 
                label="Twitter"
                onClick={() => window.open('https://x.com/ParthaCheleng', '_blank')}
              />
            </IconBar>
          </motion.div>
        </motion.div>

        {/* Right Column: Globe */}
        <motion.div 
          className="w-full md:w-[45%] flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
        >
          <div className="w-full max-w-md">
            <GlobePulse />
          </div>
        </motion.div>

      </div>

      {/* Scroll Down indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-zinc-400">Scroll Down</p>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-bounce">
            <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
