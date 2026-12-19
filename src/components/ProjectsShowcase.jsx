import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Code2, Lock } from 'lucide-react';
import LetsTalkButton from './LetsTalkButton';

export default function ProjectsShowcase({ onOpenContact }) {
  const projects = [
    {
      id: 'skillverse',
      title: 'SkillVerse AI',
      subtitle: 'AI-POWERED COURSE GENERATOR',
      category: 'AI Platform',
      desc: 'Full-stack AI learning platform generating custom courses, interactive quizzes, and instant AI tutor assistance.',
      image: '/skillverse-poster.webp',
      tags: ['React', 'Node.js', 'Vite', 'Gemini AI API'],
      demoUrl: 'https://skillverse-ai-course-generator.vercel.app/',
      isConfidential: false,
    },
    {
      id: 'ib',
      title: 'IB (Indians Boutique)',
      subtitle: 'LUXURY ETHNIC FASHION UI',
      category: 'E-Commerce Platform',
      desc: 'High-end e-commerce fashion web application featuring curated occasion collections and multi-store location finders.',
      image: '/ib-poster.webp',
      tags: ['React SPA', 'Tailwind CSS', 'Mobile First'],
      demoUrl: 'https://darshanahireworkspace.github.io/IB/',
      isConfidential: false,
    },
    {
      id: 'police',
      title: 'Police City Management',
      subtitle: 'CONFIDENTIAL ENTERPRISE SOLUTION',
      category: 'Municipal & Governance Software',
      desc: 'Enterprise governance system registering commercial shop directories (apparel, groceries, medicals), religious place records, and festival permissions with separate admin panel.',
      image: null,
      tags: ['Enterprise RBAC', 'Database Arch', 'Confidential'],
      demoUrl: null,
      isConfidential: true,
    },
  ];

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#fbf7ef] text-[#1a110a] relative overflow-hidden">
      <div className="site-container relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#b8862b]/25 text-[#9a6b17] text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#9a6b17]" />
            <span>FEATURED PROJECTS &amp; PRODUCTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1a110a] leading-tight">
            Engineered for impact. <br />
            Built for <span className="text-[#c9973a]">scale.</span>
          </h2>

          <p className="text-[#4a3c2d] text-sm sm:text-base leading-relaxed">
            Explore live digital applications and enterprise systems created by Sparrow IT and digital solutions.
          </p>
        </div>

        {/* 3-Column Compact Grid Layout (Refined rounded-2xl) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-2xl bg-white border border-[#b8862b]/25 p-5 shadow-xl hover:border-[#b8862b]/25 transition-all flex flex-col justify-between group space-y-4 text-left"
            >
              <div className="space-y-3">
                {/* Poster / Preview Container */}
                <div className="relative rounded-xl overflow-hidden aspect-video bg-white border border-[#b8862b]/25 shadow-md">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} software platform application interface preview`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 text-[#9a6b17] space-y-2">
                      <Lock className="w-8 h-8 text-[#9a6b17]" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider">Confidential Project</span>
                    </div>
                  )}

                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white backdrop-blur-md border border-[#b8862b]/25 text-[9px] font-mono font-bold text-[#9a6b17] uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[10px] font-mono font-bold text-[#9a6b17] uppercase tracking-widest">
                    {project.subtitle}
                  </div>
                  <h3 className="text-xl font-bold text-[#1a110a] group-hover:text-[#9a6b17] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#4a3c2d] leading-relaxed font-normal">
                    {project.desc}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#b8862b]/25">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-white border border-[#b8862b]/25 text-[9px] font-mono font-medium text-[#655644]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg bg-[#c9973a] hover:bg-[#c9973a] text-[#1a110a] font-semibold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      onClick={() => onOpenContact(project.title)}
                      className="flex-1 py-2 px-3 rounded-lg bg-white hover:bg-white border border-[#b8862b]/25 text-[#1a110a] font-semibold text-xs tracking-wider uppercase transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Inquire Info</span>
                      <Code2 className="w-3.5 h-3.5 text-[#9a6b17]" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="pt-4 flex justify-center">
          <LetsTalkButton onClick={() => onOpenContact()} label="Build a project like this with us" size="md" />
        </div>
      </div>
    </section>
  );
}
