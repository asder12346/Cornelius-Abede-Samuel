"use client";
import React from "react";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

export function Footer() {
  // Footer link data
  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { label: "About Me", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Web Development", href: "#services" },
        { label: "SaaS Development", href: "#services" },
        { label: "AI Integration", href: "#services" },
        {
          label: "Hire Me",
          href: "mailto:samuelabedecornelius@gmail.com",
          pulse: true,
        },
      ],
    },
  ];

  // Contact info data
  const contactInfo = [
    {
      icon: <Mail size={18} className="text-yellow-500" />,
      text: "samuelabedecornelius@gmail.com",
      href: "mailto:samuelabedecornelius@gmail.com",
    },
    {
      icon: <MapPin size={18} className="text-yellow-500" />,
      text: "Nigeria",
    },
  ];

  // Social media icons
  const socialLinks = [
    { icon: <Linkedin size={20} />, label: "LinkedIn", href: "#" },
    { icon: <Github size={20} />, label: "GitHub", href: "#" },
    { icon: <Twitter size={20} />, label: "Twitter", href: "#" },
  ];

  return (
    <footer className="bg-muted/30 relative h-fit rounded-3xl overflow-hidden m-4 md:m-8 border border-border">
      <div className="max-w-7xl mx-auto p-8 md:p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-yellow-500 text-3xl font-extrabold">
                &hearts;
              </span>
              <span className="text-foreground text-3xl font-bold">Samuel.</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              Building technology that creates real value. Specializing in Web Development, SaaS, and AI Integration.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-foreground text-lg font-semibold mb-6">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label} className="relative w-fit">
                    <a
                      href={link.href}
                      className="text-foreground/70 hover:text-yellow-500 transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.pulse && (
                      <span className="absolute top-0 -right-4 w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="text-foreground text-lg font-semibold mb-6">
              Contact Me
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-foreground/70">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="hover:text-yellow-500 transition-colors break-all"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="hover:text-yellow-500 transition-colors">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-t border-border my-8" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0 text-foreground/60">
          {/* Social icons */}
          <div className="flex space-x-6">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="hover:text-yellow-500 transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Samuel Abedecornelius. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="flex h-[15rem] sm:h-[20rem] md:h-[25rem] lg:h-[30rem] -mt-20 sm:-mt-32 md:-mt-40 lg:-mt-52 -mb-10 sm:-mb-20 md:-mb-28 lg:-mb-36 pointer-events-auto">
        <TextHoverEffect text="CORNELIUS" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
