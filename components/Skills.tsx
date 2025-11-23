import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';
import { Database, Layout, Server, Settings } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 bg-slate-950 relative">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-grid opacity-[0.05]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-indigo-400 font-mono text-sm tracking-wider uppercase mb-2 block">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Technical Arsenal</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A breakdown of my technical skills and the technologies I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((category, idx) => (
            <SkillCard key={category.category} category={category} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCard: React.FC<{ category: any; index: number }> = ({ category, index }) => {
  const icons = {
    'Web Development': <Layout className="w-6 h-6" />,
    'Cloud & DevOps': <Server className="w-6 h-6" />,
    'Programming & DB': <Database className="w-6 h-6" />,
    'Tools & Workflow': <Settings className="w-6 h-6" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 group hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
          {icons[category.category as keyof typeof icons] || <Settings />}
        </div>
        <h3 className="text-lg font-bold text-white">{category.category}</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill: string) => (
          <span
            key={skill}
            className="px-3 py-1.5 bg-slate-800 text-slate-300 text-sm rounded-md font-medium border border-slate-700 hover:bg-indigo-600/20 hover:text-indigo-300 hover:border-indigo-500/30 transition-all cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default Skills;