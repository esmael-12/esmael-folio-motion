import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Neon Commerce',
      description: 'A full-stack e-commerce platform with real-time analytics and seamless payments.',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/project1-39f11885-1772025800307.webp',
      tags: ['React', 'Supabase', 'Stripe'],
      link: '#',
      github: '#',
    },
    {
      title: 'Pulse Dashboard',
      description: 'Advanced data visualization dashboard for monitoring high-frequency trading data.',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/project2-a972e716-1772025801043.webp',
      tags: ['TypeScript', 'D3.js', 'Tailwind'],
      link: '#',
      github: '#',
    },
    {
      title: 'Zenith App',
      description: 'Mobile-first productivity application with cloud sync and AI-powered task management.',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/project3-dfce6c65-1772025800813.webp',
      tags: ['React Native', 'Node.js', 'Redis'],
      link: '#',
      github: '#',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Selected Works</h2>
            <p className="text-slate-400 max-w-md">A glimpse into some of the projects I've built using cutting-edge technologies.</p>
          </div>
          <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center mt-4 md:mt-0">
            View All Projects <ArrowUpRight className="ml-1 w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-white/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.github} className="p-3 bg-white text-slate-900 rounded-full hover:bg-indigo-500 hover:text-white transition-all">
                    <Github size={20} />
                  </a>
                  <a href={project.link} className="p-3 bg-white text-slate-900 rounded-full hover:bg-indigo-500 hover:text-white transition-all">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider bg-indigo-500/10 text-indigo-400 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;