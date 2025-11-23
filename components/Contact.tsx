import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 pt-32 pb-10 border-t border-white/5 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-600/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
            Let's work <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">together.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
            I'll try my best to get back to you!
          </p>

          <a 
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-16"
          >
            <Mail size={20} /> Say Hello
          </a>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
             <ContactCard icon={<Mail />} label="Email" value={CONTACT_INFO.email} />
             <ContactCard icon={<Phone />} label="Phone" value={CONTACT_INFO.phone} />
             <ContactCard icon={<MapPin />} label="Location" value={CONTACT_INFO.location} />
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Parampreet Singh. Built with React & Tailwind.
          </p>

          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-900 rounded-full border border-white/5 text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-600 transition-all duration-300"
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

const ContactCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex flex-col items-center p-6 bg-slate-900/50 rounded-2xl border border-white/5 hover:border-indigo-500/20 transition-colors">
        <div className="text-indigo-400 mb-3">{icon}</div>
        <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">{label}</div>
        <div className="text-slate-300 font-medium">{value}</div>
    </div>
);

export default Contact;