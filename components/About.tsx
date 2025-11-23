import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Globe, Code } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div className="order-2 lg:order-1">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                <div className="flex items-center gap-2 text-indigo-400 font-mono mb-4">
                    <Terminal size={18} />
                    <span>/about-me</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Passionate about <br />
                <span className="text-indigo-400">clean code</span> & automation.
                </h2>
                
                <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                    <p>
                        I am a <strong className="text-white">Computer Science student</strong> at Chitkara University, 
                        driven by a curiosity for how things work under the hood. My journey started with Java and 
                        evolved into building complex full-stack applications.
                    </p>
                    <p>
                        Currently, I'm deep diving into <strong className="text-indigo-400">Cloud & DevOps</strong>, learning how to deploy scalable 
                        systems on AWS and automate boring tasks using tools like n8n.
                    </p>
                    <p>
                        When I'm not coding, I'm likely exploring new tech stacks, optimizing my development workflow, 
                        or leading a team project.
                    </p>
                </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 grid grid-cols-1 gap-6">
            <Card 
              icon={<Globe className="w-6 h-6 text-cyan-400" />}
              title="Full Stack Dev"
              desc="MERN Stack, Spring Boot, & Next.js"
              delay={0}
            />
            <Card 
              icon={<Cpu className="w-6 h-6 text-purple-400" />}
              title="DevOps & Cloud"
              desc="Docker, AWS, CI/CD, & Linux"
              delay={0.1}
            />
            <Card 
              icon={<Code className="w-6 h-6 text-emerald-400" />}
              title="Problem Solving"
              desc="DSA in Java, C++, & Optimization"
              delay={0.2}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Card: React.FC<{ icon: React.ReactNode; title: string; desc: string; delay: number }> = ({ icon, title, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ x: 10 }}
    className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all duration-300 flex items-center gap-6"
  >
    <div className="p-4 rounded-xl bg-slate-900 border border-white/10 shadow-lg">
        {icon}
    </div>
    <div>
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-slate-400 text-sm">{desc}</p>
    </div>
  </motion.div>
);

export default About;