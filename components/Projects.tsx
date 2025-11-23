import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ExternalLink, Github, FolderGit2, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-slate-950 relative overflow-hidden">
        {/* Background Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6"
        >
          <div>
            <span className="text-indigo-400 font-mono text-sm tracking-wider uppercase mb-2 block">My Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
            <p className="text-slate-400 max-w-xl text-lg">
              A selection of projects that demonstrate my ability to solve complex problems with code.
            </p>
          </div>
          <a
            href="https://github.com/ParampreetSingh23"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full text-white hover:bg-white/10 border border-white/10 transition-all"
          >
            View GitHub <Github size={18} className="group-hover:rotate-12 transition-transform"/>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: any; index: number }> = ({ project, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className="group relative rounded-2xl bg-slate-900 border border-white/10 overflow-hidden"
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative h-full flex flex-col p-8 z-10">
        <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
                <FolderGit2 size={24} />
            </div>
            <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-slate-300 border border-white/5">
                {project.type}
            </span>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
            {project.title}
        </h3>
        
        <p className="text-slate-400 leading-relaxed mb-6 flex-grow">
            {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t: string) => (
            <span key={t} className="px-2.5 py-1 bg-slate-800 rounded-md text-xs font-medium text-slate-400 border border-slate-700/50">
                {t}
            </span>
            ))}
        </div>

        <div className="mt-auto flex items-center gap-4 text-sm font-medium">
             <span className="flex items-center gap-2 text-white hover:text-indigo-400 cursor-pointer transition-colors">
                View Source <ArrowUpRight size={16} />
             </span>
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;