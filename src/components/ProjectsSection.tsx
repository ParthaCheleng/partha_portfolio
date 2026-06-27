import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileTree, FileNode } from './ui/file-tree';
import { Github, ExternalLink, X } from 'lucide-react';
import MotionButton from './ui/motion-button';

const fileTreeData: FileNode[] = [
  {
    name: "projects",
    type: "folder",
    children: [
      {
        name: "full-stack-web",
        type: "folder",
        children: [
          { name: "traffic_simulator.tsx", type: "file", extension: "tsx" },
          { name: "marine_tracker.tsx", type: "file", extension: "tsx" },
        ],
      },
      {
        name: "client-web",
        type: "folder",
        children: [
          { name: "therapist-maya.tsx", type: "file", extension: "tsx" },
          { name: "blackorder.tsx", type: "file", extension: "tsx" },
        ],
      },
      {
        name: "front-end-web",
        type: "folder",
        children: [
          { name: "handicraft.tsx", type: "file", extension: "tsx" },
          { name: "global_plus.tsx", type: "file", extension: "tsx" },
        ],
      },
    ],
  },
];

const PROJECT_DATA: Record<string, any> = {
  "handicraft.tsx": {
    title: "Handicraft – Product Showcase Website",
    liveUrl: "https://handicraft-two.vercel.app/",
    githubUrl: "https://github.com/ParthaCheleng/craft-bloom-shop",
    text: "Developed a responsive handicraft product website to showcase handmade items with a clean UI and structured layout, focusing on product presentation, usability, and performance optimization.",
    image: "/handicraft.png", 
    tags: ["React.js", "Vite", "Typescript", "Tailwind CSS", "Vercel"],
    architecture: "A responsive React & TypeScript storefront built with Vite and Tailwind CSS. Employs modern component composition and smooth scroll navigation.",
    challenges: "Ensuring high-performance image loading and smooth UI animations while maintaining a responsive layout for mobile users."
  },
  "blackorder.tsx": {
    title: "BlackOrder – Community Platform Website",
    liveUrl: "https://blackorder.vercel.app/",
    githubUrl: "https://github.com/ParthaCheleng", 
    text: "Developed a modern community platform website to showcase and manage a digital community, focusing on clean UI, structured content presentation, and responsive design to enhance usability.",
    image: "/BO.webp",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    architecture: "Designed as a sleek, dark-themed community hub with interactive components and real-time content display.",
    challenges: "Building a complex layout system that scales elegantly from mobile to ultra-wide desktop monitors."
  },
  "therapist-maya.tsx": {
    title: "Therapist Website for Maya Reynolds",
    liveUrl: "https://mayareynolds.vercel.app/",
    githubUrl: "https://github.com/ParthaCheleng", 
    text: "Developed and delivered a responsive website for a professional therapist as a freelance project, focusing on clean UI, accessibility, and conversion-driven design to establish a trustworthy online presence.",
    image: "/Therapy.jpeg",
    tags: ["React", "Tailwind CSS", "Vercel", "Accessibility"],
    architecture: "Focused on high accessibility standards, using semantic HTML, ARIA labels, and a highly legible typography system.",
    challenges: "Balancing a calming, professional aesthetic with clear call-to-actions without feeling overly corporate."
  },
  "traffic_simulator.tsx": {
    title: "Traffic Simulator",
    liveUrl: "https://traffic-wizard.vercel.app/",
    githubUrl: "https://github.com/ParthaCheleng/traffic_wizard", 
    text: "A decoupled client-server architecture utilizing continuous WebSocket streaming and advanced geospatial processing for real-time map synchronization.",
    image: "/traffic.jpeg",
    tags: ["Next.js", "Node.js", "WebSockets", "MapLibre"],
    architecture: "A decoupled client-server architecture utilizing continuous WebSocket streaming and advanced geospatial processing for real-time map synchronization.",
    challenges: "Optimizing complex state updates and geospatial calculations (like point-in-polygon collision detection) to prevent UI thread blocking and browser freezing."
  },
  "marine_tracker.tsx": {
    title: "Marine Tracker",
    liveUrl: "https://marine-tracker-kappa.vercel.app/",
    githubUrl: "https://github.com/ParthaCheleng/marine-tracker", 
    text: "An interactive, high-performance tracking dashboard built to visualize real-world marine megafauna telemetry and conservation data.",
    image: "/maine.jpeg",
    tags: ["Next.js", "Supabase (PostgreSQL)", "MapLibre GL", "GeoJSON / Turf.js", "Data Visualization", "Tailwind CSS", "TypeScript"],
    architecture: "A Next.js full-stack app featuring MapLibre GL for cinematic geospatial rendering. A Node.js ingestion engine normalizes massive telemetry datasets into Supabase (PostgreSQL). The UI includes a premium glassmorphic design, dynamic charts (Recharts), and a custom time-series playback engine for animating animal movements.",
    challenges: "Rendering over 130,000+ geographical data points smoothly without UI lag. We solved this by migrating to a Supabase spatial database, algorithmically smoothing GPS tracks with Turf.js Bezier splines to reduce vector density, and heavily memoizing the React render cycle for 60fps cinematic map playback."
  },
  "global_plus.tsx": {
    title: "Global Pulse",
    liveUrl: "https://global-pulse-frontend.vercel.app/",
    githubUrl: "https://github.com/ParthaCheleng", 
    text: "A sleek frontend application presenting global data insights with a modern, responsive user interface.",
    image: "/global-pluse.jpeg",
    tags: ["React", "Frontend", "UI/UX"],
    architecture: "Component-driven frontend architecture focusing on sleek animations and highly responsive layouts.",
    challenges: "Crafting perfectly responsive designs that adapt to all screen sizes while maintaining the design language."
  }
};

const ProjectsSection = () => {
  const [openFiles, setOpenFiles] = useState<string[]>([]);
  const [activeFile, setActiveFile] = useState<string | null>(null);

  const handleSelect = (node: FileNode) => {
    if (!openFiles.includes(node.name)) {
      setOpenFiles((prev) => [...prev, node.name]);
    }
    setActiveFile(node.name);
  };

  const handleCloseTab = (e: React.MouseEvent, fileName: string) => {
    e.stopPropagation();
    const newOpenFiles = openFiles.filter((f) => f !== fileName);
    setOpenFiles(newOpenFiles);
    
    if (activeFile === fileName) {
      if (newOpenFiles.length > 0) {
        // Switch to the last opened tab
        setActiveFile(newOpenFiles[newOpenFiles.length - 1]);
      } else {
        setActiveFile(null);
      }
    }
  };

  const activeData = activeFile ? PROJECT_DATA[activeFile] : null;

  return (
    <section id="projects" className="py-20 md:py-32 bg-[#050505] text-zinc-300">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">Workspace</h2>
          <div className="w-24 h-1.5 bg-amber-500 rounded-full mx-auto mt-4"></div>
          <p className="text-zinc-400 text-lg mt-6 max-w-2xl mx-auto">
            Explore my featured projects in this interactive environment.
          </p>
        </motion.div>

        {/* VS Code Style Container */}
        <div className="flex flex-col md:flex-row bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl min-h-[700px]">
          
          {/* Left Panel: File Explorer */}
          <div className="w-full md:w-1/4 border-b md:border-b-0 md:border-r border-zinc-800 bg-[#09090b] flex flex-col">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Explorer</span>
            </div>
            <div className="p-2 flex-grow overflow-y-auto">
              <FileTree data={fileTreeData} onSelect={handleSelect} className="border-none p-0 bg-transparent" />
            </div>
          </div>

          {/* Right Panel: Workspace */}
          <div className="w-full md:w-3/4 flex flex-col bg-[#050505] relative overflow-hidden">
            {/* Top Tab Bar */}
            <div className="flex bg-[#09090b] border-b border-zinc-800 h-12 overflow-x-auto custom-scrollbar">
              <AnimatePresence initial={false}>
                {openFiles.map(file => (
                  <motion.div 
                    key={file}
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className={`flex items-center gap-3 px-4 border-r border-r-zinc-800 cursor-pointer min-w-max transition-colors overflow-hidden whitespace-nowrap ${
                      activeFile === file 
                        ? 'bg-[#050505] border-t-2 border-t-amber-500' 
                        : 'bg-transparent border-t-2 border-t-transparent hover:bg-zinc-900/50'
                    }`}
                    onClick={() => setActiveFile(file)}
                  >
                    <span className="text-amber-400 text-sm">⚛</span>
                    <span className={`text-sm font-mono ${activeFile === file ? 'text-zinc-200' : 'text-zinc-500'}`}>
                      {file}
                    </span>
                    <button 
                      onClick={(e) => handleCloseTab(e, file)}
                      className="ml-2 hover:bg-zinc-800 p-1 rounded-md transition-colors"
                    >
                      <X size={14} className={activeFile === file ? 'text-zinc-400' : 'text-zinc-600'} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Content Viewport */}
            <div className="flex-grow p-4 md:p-8 overflow-y-auto relative">
              <AnimatePresence mode="wait">
                {!activeData ? (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-zinc-500 pt-20"
                  >
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-20">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="3" y1="9" x2="21" y2="9"></line>
                      <line x1="9" y1="21" x2="9" y2="9"></line>
                    </svg>
                    <p className="text-lg">Select a file from the explorer to view</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeFile}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-8 max-w-4xl mx-auto"
                  >
                    {/* Browser Preview Module */}
                    <div className="flex flex-col rounded-xl overflow-hidden border border-zinc-800 shadow-xl bg-[#09090b]">
                      {/* Browser Header */}
                      <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex items-center gap-4">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="flex-1 bg-zinc-950 rounded-md px-3 py-1.5 text-center flex items-center justify-center">
                          <span className="text-xs text-zinc-500 font-mono truncate">{activeData.liveUrl}</span>
                        </div>
                        <div className="flex gap-2">
                          <a href={activeData.githubUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors">
                            <Github size={16} />
                          </a>
                          <a href={activeData.liveUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors">
                            <ExternalLink size={16} />
                          </a>
                        </div>
                      </div>
                      
                      {/* Browser Body with Animated Zoom */}
                      <div className="relative w-full h-[400px] overflow-hidden group bg-zinc-950">
                        <img 
                          src={activeData.image} 
                          alt={activeData.title}
                          className="w-full h-full object-cover transition-transform duration-[8000ms] ease-out group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4">
                      <MotionButton 
                        label="Launch App" 
                        href={activeData.liveUrl} 
                        icon={<ExternalLink size={20} />} 
                      />
                      <MotionButton 
                        label="Repository" 
                        href={activeData.githubUrl} 
                        icon={<Github size={20} />} 
                      />
                    </div>

                    {/* Code Documentation Panel */}
                    <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 md:p-8 mt-4 font-sans prose prose-invert max-w-none">
                      <h1 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-2">{activeData.title}</h1>
                      <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                        {activeData.text}
                      </p>

                      <h2 className="text-xl font-semibold text-amber-500 mt-8 mb-4 border-b border-zinc-800 pb-2">Architectural Overview & Features</h2>
                      <p className="text-zinc-300 leading-relaxed">
                        {activeData.architecture}
                      </p>

                      <h2 className="text-xl font-semibold text-amber-500 mt-8 mb-4 border-b border-zinc-800 pb-2">Core Engineering Challenges Faced</h2>
                      <p className="text-zinc-300 leading-relaxed">
                        {activeData.challenges}
                      </p>

                      <h2 className="text-xl font-semibold text-amber-500 mt-8 mb-4 border-b border-zinc-800 pb-2">Core Elements</h2>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {activeData.tags.map((tag: string, index: number) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 text-sm rounded-md font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
