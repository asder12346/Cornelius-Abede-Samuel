/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { MinimalistHero } from '@/components/ui/minimalist-hero';
import { CardStack, type CardStackItem } from '@/components/ui/card-stack';
import { StaggerTestimonials } from '@/components/ui/stagger-testimonials';
import { Feature } from '@/components/ui/feature-section-with-bento-grid';
import { IconCloud } from '@/components/ui/interactive-icon-cloud';
import { Footer } from '@/components/footer';
import heroImage from './assets/hero-samuel.png';

const slugs = [
  "typescript", "javascript", "python", "react", "html5", "css3",
  "nodedotjs", "express", "nextdotjs", "amazonaws", "postgresql",
  "supabase", "docker", "git", "github", "figma", "vercel", "tailwindcss"
];

import { Github, Linkedin, Mail, Twitter, Code, BrainCircuit, LayoutTemplate, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function App() {
  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#' },
    { icon: Github, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Mail, href: 'mailto:samuelabedecornelius@gmail.com' },
  ];

  const projectItems: CardStackItem[] = [
    {
      id: 1,
      title: "Great Success Homes",
      description: "A modern real estate website designed to improve credibility and present property services clearly.",
      imageSrc: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop",
      href: "#",
    },
    {
      id: 2,
      title: "Glisten Dental Clinic",
      description: "A professional healthcare website designed to present the clinic's services clearly and make it easier for patients to find information.",
      imageSrc: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop",
      href: "https://glisten-dental-clinic.vercel.app/",
    },
    {
      id: 3,
      title: "AI Website Chat Assistant",
      description: "A smart AI chatbot that can be trained on a company's website to answer customer questions automatically.",
      imageSrc: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1000&auto=format&fit=crop",
      href: "#",
    },
    {
      id: 4,
      title: "Chat Video Application",
      description: "A web application that allows users to upload or paste a video link and interact with the content.",
      imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
      href: "#",
    },
  ];

  const services = [
    {
      icon: LayoutTemplate,
      title: "Web Development",
      description: "I design and build modern, responsive websites that help businesses present themselves professionally online.",
      features: ['Clean design', 'Mobile responsiveness', 'Fast loading performance', 'Strong user experience'],
    },
    {
      icon: Code,
      title: "SaaS Development",
      description: "I build SaaS products that help businesses automate tasks and improve productivity.",
      features: ['Content automation', 'AI assistants', 'Productivity platforms', 'Information management'],
    },
    {
      icon: BrainCircuit,
      title: "AI Integration",
      description: "I integrate AI into applications to make systems smarter and more useful.",
      features: ['AI chat assistants', 'Document search systems', 'RAG pipelines', 'Workflow automation'],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Noise texture overlay for depth */}
      <div className="noise-overlay" aria-hidden="true" />

      <MinimalistHero
        logoText="Cornelius."
        navLinks={navLinks}
        mainText="I design and build modern websites, SaaS tools, and AI-powered solutions that help businesses grow, improve their digital presence, and automate important processes."
        readMoreLink="#about"
        imageSrc={heroImage}
        imageAlt="Portrait of Samuel"
        overlayText={{ part1: 'build', part2: 'value.' }}
        socialLinks={socialLinks}
        locationText="Nigeria"
      />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-24 space-y-36">

        {/* ── About ── */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <span className="inline-block mb-4 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">About Me</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 gradient-text leading-tight">Who I Am</h2>
            <div className="space-y-4 text-foreground/60 leading-7 text-[15px]">
              <p>
                I am a software engineering student and a passionate developer who focuses on building practical technology solutions. My work combines{' '}
                <strong className="text-foreground/80 font-semibold">web development, SaaS product development, and AI integration</strong>{' '}
                to create tools that solve real-world problems.
              </p>
              <p>I enjoy turning ideas into functional digital products that businesses and individuals can actually use.</p>
              <p className="text-lg font-semibold text-foreground mt-8">
                My goal is simple:<br />
                <span className="gold-gradient-text">Build technology that creates real value.</span>
              </p>
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative h-[420px] rounded-3xl overflow-hidden border border-border/50"
          >
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10 pointer-events-none" />
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
              alt="Workspace"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute bottom-6 left-6 z-20">
              <div className="glass-card rounded-xl px-4 py-3 glow-border">
                <p className="text-xs text-foreground/50 font-medium">Status</p>
                <p className="text-sm font-semibold text-green-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-500 inline-block animate-pulse" />
                  Open to Opportunities
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Services ── */}
        <section id="services" className="py-4">
          <div className="text-center mb-20">
            <motion.span {...fadeUp} transition={{ duration: 0.5 }} className="inline-block mb-3 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">
              Services
            </motion.span>
            <motion.h2 {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight gradient-text mb-4">
              What I Do
            </motion.h2>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }} className="h-1 w-16 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative p-8 rounded-3xl border border-border bg-muted/20 hover:border-yellow-500/30 transition-all duration-400 overflow-hidden cursor-default"
              >
                {/* Corner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
                <div className="absolute top-0 right-0 h-32 w-32 bg-yellow-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -mr-10 -mt-10 pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-yellow-500/20 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-yellow-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-foreground/50 mb-8 leading-relaxed text-sm min-h-[60px]">{service.description}</p>
                  <ul className="space-y-2.5">
                    {service.features.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-foreground/60">
                        <CheckCircle2 className="w-4 h-4 text-yellow-500/60 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Featured Projects ── */}
        <section id="projects" className="overflow-hidden py-4 w-full">
          <div className="text-center mb-16">
            <motion.span {...fadeUp} transition={{ duration: 0.5 }} className="inline-block mb-3 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">
              Work
            </motion.span>
            <motion.h2 {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold gradient-text">
              Featured Projects
            </motion.h2>
          </div>
          <div className="mx-auto w-full flex justify-center">
            <CardStack items={projectItems} initialIndex={0} autoAdvance intervalMs={3000} pauseOnHover showDots />
          </div>
        </section>

        {/* ── Skills ── */}
        <section id="skills" className="py-4">
          <div className="text-center mb-16">
            <motion.span {...fadeUp} transition={{ duration: 0.5 }} className="inline-block mb-3 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">
              Expertise
            </motion.span>
            <motion.h2 {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight gradient-text mb-4">
              Core Skills
            </motion.h2>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }} className="h-1 w-16 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto rounded-full" />
          </div>

          {/* Main skills grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* LEFT — Frontend (larger featured card) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 relative group rounded-3xl border border-border/60 bg-muted/10 p-8 overflow-hidden hover:border-yellow-500/30 transition-all duration-500 glass-card"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/6 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-500/8 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center shrink-0">
                    <LayoutTemplate className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Frontend Development</h3>
                    <p className="text-xs text-foreground/40 mt-0.5">Interfaces &amp; UX</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/50 leading-relaxed mb-8">
                  Building responsive, accessible, and performant user interfaces that users love.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-background/50 border border-border/60 rounded-full text-xs font-semibold text-foreground/70 hover:border-yellow-500/30 hover:text-yellow-400 transition-all duration-200 cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* RIGHT — Backend + AI stacked */}
            <div className="lg:col-span-3 flex flex-col gap-6">

              {/* Backend card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative group rounded-3xl border border-border/60 bg-muted/10 p-8 overflow-hidden hover:border-yellow-500/30 transition-all duration-500 glass-card flex-1"
              >
                <div className="absolute inset-0 bg-gradient-to-bl from-yellow-500/6 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center shrink-0">
                        <Code className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">Backend &amp; Database</h3>
                        <p className="text-xs text-foreground/40 mt-0.5">APIs &amp; Data Architecture</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed mb-6">
                    Designing scalable APIs and robust database architectures.
                  </p>

                  {/* Skill pills with proficiency dot indicator */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { name: 'Node.js', level: 'Expert' },
                      { name: 'Python', level: 'Advanced' },
                      { name: 'Supabase', level: 'Proficient' },
                    ].map((skill) => (
                      <div key={skill.name} className="flex items-center gap-2 px-3 py-2.5 bg-background/50 border border-border/60 rounded-xl hover:border-yellow-500/30 hover:bg-yellow-500/5 transition-all duration-200 group/pill">
                        <span className={`h-2 w-2 rounded-full shrink-0 ${skill.level === 'Expert' ? 'bg-yellow-400' : skill.level === 'Advanced' ? 'bg-yellow-500/70' : 'bg-yellow-500/40'}`} />
                        <div>
                          <p className="text-xs font-semibold text-foreground/80 group-hover/pill:text-foreground transition-colors">{skill.name}</p>
                          <p className="text-[10px] text-foreground/35">{skill.level}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* AI & ML card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative group rounded-3xl border border-border/60 bg-muted/10 p-8 overflow-hidden hover:border-yellow-500/30 transition-all duration-500 glass-card flex-1"
              >
                <div className="absolute inset-0 bg-gradient-to-tl from-yellow-500/6 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center shrink-0">
                        <BrainCircuit className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">AI &amp; Machine Learning</h3>
                        <p className="text-xs text-foreground/40 mt-0.5">Intelligent Systems</p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-1 rounded-full uppercase">
                      Trending
                    </span>
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed mb-6">
                    Integrating intelligent features and automating workflows with cutting-edge AI.
                  </p>

                  {/* Skill chips styled differently */}
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { name: 'LLMs', hot: true },
                      { name: 'RAG', hot: true },
                      { name: 'OpenAI', hot: false },
                      { name: 'LangChain', hot: false },
                      { name: 'Data Analysis', hot: false },
                    ].map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-default ${
                          skill.hot
                            ? 'bg-yellow-500/15 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/25'
                            : 'bg-background/50 border-border/60 text-foreground/60 hover:border-yellow-500/30 hover:text-yellow-400'
                        }`}
                      >
                        {skill.hot && <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-pulse" />}
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Technologies ── */}
        <section id="technologies" className="py-4 overflow-hidden w-full">
          <div className="text-center mb-8">
            <motion.span {...fadeUp} transition={{ duration: 0.5 }} className="inline-block mb-3 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">
              Stack
            </motion.span>
            <motion.h2 {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight gradient-text mb-4">
              Technologies I Use
            </motion.h2>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }} className="h-1 w-16 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto rounded-full" />
          </div>
          <div className="relative flex size-full max-w-4xl mx-auto items-center justify-center overflow-hidden rounded-3xl border border-border/40 bg-muted/10 px-20 pb-20 pt-8">
            <IconCloud iconSlugs={slugs} />
          </div>
        </section>

        {/* ── Process ── */}
        <Feature />

        {/* ── Currently Building ── */}
        <section id="currently-building" className="py-4">
          {/* Header */}
          <div className="flex items-center gap-3 mb-12">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500" />
            </span>
            <span className="text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">Currently Building</span>
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* ── 1. Chat Video ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/8 via-muted/10 to-background overflow-hidden p-8 hover:border-emerald-500/40 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-[60px] -mr-16 -mt-16 pointer-events-none group-hover:opacity-150 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                </div>

                <span className="text-[10px] font-bold tracking-[0.25em] text-emerald-500/50 uppercase mb-2">Project 01</span>
                <h3 className="text-2xl font-extrabold text-foreground mb-3 uppercase tracking-tight">Chat Video</h3>
                <p className="text-sm text-foreground/55 leading-7 mb-6 flex-grow">
                  An AI-powered web app that allows users to chat with video content. The system processes video transcripts, indexes them using embeddings, and enables natural language interaction with the video’s knowledge.
                </p>

                <ul className="space-y-2.5 mb-7">
                  {[
                    'Video processing',
                    'Transcription',
                    'RAG retrieval',
                    'Chat interface',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-foreground/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {['React / Next.js', 'Python backend', 'Vector database', 'Speech-to-text'].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-semibold text-emerald-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── 2. RAG Knowledge System ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="relative group rounded-3xl border border-indigo-500/20 bg-muted/10 glass-card overflow-hidden p-8 hover:border-indigo-500/30 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/8 rounded-full blur-[60px] -mr-12 -mt-12 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
                  </svg>
                </div>

                <span className="text-[10px] font-bold tracking-[0.25em] text-indigo-400/60 uppercase mb-2">Project 02</span>
                <h3 className="text-2xl font-extrabold text-foreground mb-3 tracking-tight">RAG Knowledge System</h3>
                <p className="text-sm text-foreground/55 leading-7 mb-6 flex-grow">
                  A scalable Retrieval-Augmented Generation system that enables semantic search and question answering across large document collections.
                </p>

                <ul className="space-y-2.5 mb-7">
                  {[
                    'Document ingestion',
                    'Chunking strategies',
                    'Embedding pipelines',
                    'Vector search',
                    'Contextual LLM responses',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-foreground/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {['Python', 'embeddings', 'vector database', 'API pipeline'].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-semibold text-indigo-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── 3. Review Pal ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="relative group rounded-3xl border border-yellow-500/20 bg-muted/10 glass-card overflow-hidden p-8 hover:border-yellow-500/30 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500/8 rounded-full blur-[60px] -mr-12 -mt-12 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-yellow-500/15 border border-yellow-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <BrainCircuit className="w-7 h-7 text-yellow-500" />
                </div>

                <span className="text-[10px] font-bold tracking-[0.25em] text-yellow-400/60 uppercase mb-2">Project 03</span>
                <h3 className="text-2xl font-extrabold text-foreground mb-3 tracking-tight">Review Pal</h3>
                <p className="text-sm text-foreground/55 leading-7 mb-6 flex-grow">
                  An AI assistant that helps businesses generate professional responses to customer reviews automatically. Target users include restaurants, hotels, online stores, and service businesses.
                </p>

                <ul className="space-y-2.5 mb-7">
                  {[
                    'Sentiment detection',
                    'AI-generated responses',
                    'Tone customization',
                    'Response suggestions',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-foreground/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {['AI text generation', 'sentiment analysis', 'web dashboard'].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-[10px] font-semibold text-yellow-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ── Testimonials ── */}
        <section id="testimonials" className="py-4 w-full">
          <div className="text-center mb-16">
            <motion.span {...fadeUp} transition={{ duration: 0.5 }} className="inline-block mb-3 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">
              Social Proof
            </motion.span>
            <motion.h2 {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight gradient-text mb-4">
              What Clients Say
            </motion.h2>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }} className="h-1 w-16 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto rounded-full" />
          </div>
          <div className="mx-auto w-full flex justify-center">
            <StaggerTestimonials />
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="relative rounded-3xl border border-border/50 bg-muted/8 p-8 md:p-16 overflow-hidden">
          {/* Decorative top border gradient */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <span className="inline-block mb-4 text-xs font-bold tracking-[0.3em] text-yellow-500/80 uppercase">Contact</span>
              <h2 className="text-4xl md:text-6xl font-extrabold mb-6 gradient-text leading-tight">Let's Work Together</h2>
              <p className="text-[15px] text-foreground/50 mb-10 leading-7">
                If you have an idea, a business, or a project that needs technology, I would love to work with you. Let's build something meaningful.
              </p>

              <div className="space-y-5">
                <a href="mailto:samuelabedecornelius@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                    <Mail className="w-4 h-4 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/40 font-medium tracking-wider uppercase">Email</p>
                    <p className="text-sm font-semibold text-foreground/80 group-hover:text-yellow-400 transition-colors">
                      samuelabedecornelius@gmail.com
                    </p>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                    <Linkedin className="w-4 h-4 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/40 font-medium tracking-wider uppercase">LinkedIn</p>
                    <p className="text-sm font-semibold text-foreground/80 group-hover:text-yellow-400 transition-colors flex items-center gap-1">
                      Connect with me <ExternalLink className="w-3 h-3" />
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-border/60">
              <h3 className="text-xl font-bold mb-6 text-foreground">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-foreground/50 tracking-wider uppercase">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border/60 focus:border-yellow-500/60 focus:ring-1 focus:ring-yellow-500/30 outline-none transition-all text-sm placeholder:text-foreground/30"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-foreground/50 tracking-wider uppercase">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border/60 focus:border-yellow-500/60 focus:ring-1 focus:ring-yellow-500/30 outline-none transition-all text-sm placeholder:text-foreground/30"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-foreground/50 tracking-wider uppercase">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border/60 focus:border-yellow-500/60 focus:ring-1 focus:ring-yellow-500/30 outline-none transition-all resize-none text-sm placeholder:text-foreground/30"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl transition-colors flex items-center justify-center gap-2 mt-2 text-sm tracking-wide"
                >
                  Send Message <ArrowRight className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
