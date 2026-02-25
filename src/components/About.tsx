import React from 'react';
import { motion } from 'framer-motion';
import { User, Terminal, Cpu, Coffee } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '5+', icon: <Terminal className="w-5 h-5" /> },
    { label: 'Technologies', value: '15+', icon: <Cpu className="w-5 h-5" /> },
    { label: 'Cup of Coffee', value: '∞', icon: <Coffee className="w-5 h-5" /> },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-indigo-500/20 rounded-2xl blur-xl" />
            <div className="relative space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
                <User className="text-indigo-500" />
                About Me
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                I am a passionate Frontend Developer with a keen eye for design and a love for creating seamless user experiences. With over 5 years of experience in the industry, I specialize in building responsive, accessible, and performant web applications.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                My journey started with a curiosity for how things work on the web, which evolved into a career dedicated to mastering the modern frontend ecosystem. I thrive in collaborative environments and enjoy solving complex problems through clean and efficient code.
              </p>
              
              <div className="grid grid-cols-3 gap-6 pt-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="p-4 bg-slate-800/50 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-colors">
                    <div className="text-indigo-400 mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-64 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl" />
              <div className="h-40 bg-slate-800 rounded-3xl border border-white/5" />
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-40 bg-slate-800 rounded-3xl border border-white/5" />
              <div className="h-64 bg-gradient-to-tr from-cyan-600 to-indigo-700 rounded-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;