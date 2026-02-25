import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: 'Frontend',
      skills: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Next.js', 'Redux'],
    },
    {
      title: 'Tools & Design',
      skills: ['Figma', 'Git/GitHub', 'VS Code', 'Webpack', 'Vite', 'Adobe XD'],
    },
    {
      title: 'Backend (Basic)',
      skills: ['Node.js', 'Express', 'Supabase', 'PostgreSQL', 'REST APIs', 'Firebase'],
    },
  ];

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Stack</h2>
          <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-slate-900/50 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group"
            >
              <h3 className="text-xl font-bold text-white mb-6 group-hover:text-indigo-400 transition-colors">
                {cat.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-slate-800 text-slate-300 text-sm font-medium rounded-lg border border-white/5 hover:bg-indigo-600/10 hover:border-indigo-500/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;