import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MinimalistHeroProps {
  logoText: string;
  navLinks: { label: string; href: string }[];
  mainText: string;
  readMoreLink: string;
  imageSrc: string;
  imageAlt: string;
  overlayText: {
    part1: string;
    part2: string;
  };
  socialLinks: { icon: LucideIcon; href: string }[];
  locationText: string;
  className?: string;
}

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    className="nav-link-underline text-xs font-semibold tracking-[0.2em] text-foreground/50 transition-colors hover:text-foreground/90"
  >
    {children}
  </a>
);

const SocialIcon: React.FC<{ href: string; icon: LucideIcon }> = ({ href, icon: Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-foreground/50 transition-all duration-300 hover:border-yellow-500/50 hover:text-yellow-400 hover:bg-yellow-500/10"
  >
    <Icon className="h-4 w-4" />
  </a>
);

export const MinimalistHero = ({
  logoText,
  navLinks,
  mainText,
  readMoreLink,
  imageSrc,
  imageAlt,
  overlayText,
  socialLinks,
  locationText,
  className,
}: MinimalistHeroProps) => {
  return (
    <div
      className={cn(
        'relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-background p-6 font-sans md:p-12',
        className
      )}
    >
      {/* Animated ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{ scale: [1, 1.25, 1], x: [0, 80, 0], y: [0, 40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="ambient-blob -top-[15%] -left-[5%] w-[55%] h-[55%] bg-yellow-500/6"
        />
        <motion.div
          animate={{ scale: [1, 1.35, 1], x: [0, -80, 0], y: [0, 80, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          className="ambient-blob top-[35%] -right-[15%] w-[50%] h-[70%] bg-yellow-600/5"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 40, 0], y: [0, -60, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="ambient-blob bottom-0 left-[20%] w-[40%] h-[40%] bg-indigo-900/10"
        />
      </div>

      {/* Header */}
      <header className="z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xl font-bold tracking-wider"
        >
          {logoText}
        </motion.div>
        <div className="hidden items-center space-x-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.label} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col space-y-1.5 md:hidden"
          aria-label="Open menu"
        >
          <span className="block h-0.5 w-6 bg-foreground" />
          <span className="block h-0.5 w-6 bg-foreground" />
          <span className="block h-0.5 w-5 bg-foreground" />
        </motion.button>
      </header>

      {/* Main Content */}
      <div className="relative grid w-full max-w-7xl flex-grow grid-cols-3 items-center gap-4 py-8 md:gap-0 md:py-0">
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="z-20 text-left space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-2 py-1 text-[9px] sm:text-[11px] font-medium text-green-400 tracking-wider">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
            </span>
            <span className="hidden sm:inline">Available for work</span>
            <span className="sm:hidden">Available</span>
          </div>
          <p className="text-[10px] sm:text-xs md:text-sm leading-5 sm:leading-6 md:leading-7 text-foreground/60">
            {mainText}
          </p>
          <a
            href={readMoreLink}
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-sm font-semibold text-yellow-400/80 hover:text-yellow-400 transition-colors group"
          >
            Read More
            <svg
              className="h-3 w-3 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Center Image */}
        <div className="relative flex justify-center items-center h-full min-h-[200px] sm:min-h-[300px] md:min-h-0">
          {/* Glow ring */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="absolute z-0 h-[130px] w-[130px] sm:h-[200px] sm:w-[200px] md:h-[300px] md:w-[300px] lg:h-[420px] lg:w-[420px] xl:h-[520px] xl:w-[520px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(234,179,8,0.85) 0%, rgba(234,179,8,0.6) 60%, rgba(234,179,8,0) 100%)',
            }}
          />
          {/* Ring decoration */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="absolute z-1 h-[155px] w-[155px] sm:h-[230px] sm:w-[230px] md:h-[340px] md:w-[340px] lg:h-[460px] lg:w-[460px] xl:h-[560px] xl:w-[560px] rounded-full border border-yellow-500/20"
          />
          <motion.img
            src={imageSrc}
            alt={imageAlt}
            className="relative z-10 h-auto w-24 sm:w-36 md:w-52 lg:w-64 xl:w-80 object-cover scale-110"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = `https://placehold.co/400x600/eab308/ffffff?text=Image+Not+Found`;
            }}
          />
        </div>

        {/* Right Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="z-20 flex items-center justify-center text-center"
        >
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl md:text-6xl lg:text-8xl xl:text-9xl leading-none gradient-text">
            {overlayText.part1}
            <br />
            <span className="gold-gradient-text">{overlayText.part2}</span>
          </h1>
        </motion.div>
      </div>

      {/* Footer Elements */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="z-30 flex w-full max-w-7xl items-center justify-between"
      >
        <div className="flex items-center gap-3">
          {socialLinks.map((link, index) => (
            <SocialIcon key={index} href={link.href} icon={link.icon} />
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-foreground/40 tracking-widest">
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/60 inline-block" />
          {locationText}
        </div>
      </motion.footer>
    </div>
  );
};
