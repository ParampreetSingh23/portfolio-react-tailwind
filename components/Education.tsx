import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-32 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
                    <GraduationCap size={24} />
                </div>
                <h2 className="text-3xl font-bold text-white">Education</h2>
            </div>
            
            <div className="relative pl-8 border-l border-slate-700/50 space-y-12">
              <div className="relative group">
                {/* Timeline Dot */}
                <span className="absolute -left-[39px] top-6 w-5 h-5 rounded-full border-4 border-slate-900 bg-indigo-500 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
                
                <div className="bg-slate-800/50 p-8 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:bg-slate-800">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">{EDUCATION.degree}</h3>
                        <p className="text-indigo-400 font-medium">{EDUCATION.institution}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/5 text-slate-300 text-xs rounded-full border border-white/5 mt-2 sm:mt-0">
                      <Calendar size={12} /> {EDUCATION.year}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    {EDUCATION.details.map((detail, idx) => (
                      <div key={idx} className="text-slate-400 text-sm flex items-start gap-3">
                        <BookOpen size={16} className="text-slate-600 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400">
                    <Award size={24} />
                </div>
                <h2 className="text-3xl font-bold text-white">Certifications</h2>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, index) => (
                <div 
                  key={index}
                  className="group relative p-6 bg-slate-800/30 rounded-2xl border border-white/5 hover:border-purple-500/30 hover:bg-slate-800/80 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                      <Award className="text-purple-500 transform rotate-12" size={40} />
                  </div>
                  
                  <div className="relative z-10 flex items-center gap-5">
                    <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border border-white/10 group-hover:border-purple-500/50 transition-colors">
                       <Award className="text-slate-400 group-hover:text-purple-400 transition-colors" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-200 group-hover:text-white transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                        {cert.issuer} 
                        {cert.status && (
                            <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-500 text-[10px] uppercase font-bold rounded tracking-wider border border-yellow-500/20">
                                {cert.status}
                            </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;