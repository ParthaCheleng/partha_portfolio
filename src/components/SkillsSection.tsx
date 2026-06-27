
import { motion } from 'framer-motion';
import { IconCloudDemo } from './ui/icon-cloud-demo';
import { Skills } from './ui/skills-showcase';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32 bg-background text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold">My Skills</h2>
          <div className="w-24 h-1.5 bg-primary rounded-full mx-auto mt-4"></div>
          <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
            The technologies and tools I specialize in
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
            {/* Left: Icon Cloud */}
            <motion.div 
              className="w-full md:w-1/2 flex items-center justify-center md:justify-start md:-ml-8 lg:-ml-16"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-[350px] h-[350px] md:w-[480px] md:h-[480px] lg:w-[550px] lg:h-[550px] flex items-center justify-center">
                <IconCloudDemo />
              </div>
            </motion.div>

            {/* Right: Skills Showcase */}
            <motion.div 
              className="w-full md:w-1/2 flex items-center justify-center md:justify-end"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Skills />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

