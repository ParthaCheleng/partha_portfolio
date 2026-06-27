import { motion } from 'framer-motion';
import { TextMarquee } from './ui/text-marquee';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-12 md:gap-20">
            <motion.div 
              className="w-full md:w-2/5"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <div className="h-[400px] w-full md:w-[300px] overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500/20 to-zinc-800/20">
                  <img 
                    src="/about-img.png" 
                    alt="Portrait of Partha" 
                    className="w-full h-full object-top object-contain transition-all duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent opacity-60"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-amber-500 rounded-2xl"></div>
                <div className="absolute top-6 left-6 -z-10 w-full h-full bg-zinc-800/20 rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div 
              className="w-full md:w-3/5"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-2 text-zinc-100">About Me</h2>
              <div className="w-20 h-1.5 bg-amber-500 rounded-full mb-6"></div>

              <p className="text-lg text-zinc-400 mb-6">
                Hey there! I'm Partha — a full-stack web wizard on a mission to craft pixel-perfect, jaw-droppingly smooth digital adventures. 
                I accidentally clicked “View Source” back in college, and boom — I’ve been coding ever since like it’s my favorite side quest.
              </p>

              <p className="text-lg text-zinc-400 mb-6">
                I love building everything from cozy little biz sites to full-blown web apps with all the bells and whistles. 
                My superpower? Crafting interfaces so smooth, even your grandma could use them — fast, friendly, and fun all the way!
              </p>

              <p className="text-lg text-zinc-400">
                When I’m not slaying bugs with my keyboard sword, I’m on a side quest bingeing Interstellar (again) or grinding through indie games. Code or content, I just love turning tech into tales.
              </p>

              <div className="mt-8 flex flex-col items-center gap-8">
                <TextMarquee
                  prefix={<span className="text-lg md:text-xl font-semibold text-zinc-500 mr-2">partha.nutshell/</span>}
                  height={80}
                  itemHeight={40}
                  speed={0.8}
                  className="text-lg md:text-xl font-bold text-amber-500"
                >
                  <span>Partha</span>
                  <span>MERN Maestro</span>
                  <span>Logic Brewer</span>
                  <span>India</span>
                  <span>Indy Grinder</span>
                  <span>Wizard</span>
                </TextMarquee>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
