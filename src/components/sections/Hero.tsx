"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Eye, TerminalSquare } from "lucide-react";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const roles = [
  "Full-Stack Developer",
  "AI Application Developer",
  "Software Engineer",
];

gsap.registerPlugin();

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
      )
        .fromTo(
          titleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.6"
        )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          descriptionRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          buttonsRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.8, rotate: -5 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: "elastic.out(1, 0.5)" },
          "-=1"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-primary/20 rounded-full blur-[120px] pointer-events-none z-[-1]" />
      <div className="absolute top-1/4 right-1/4 w-[30vw] h-[30vw] bg-secondary/20 rounded-full blur-[100px] pointer-events-none z-[-1]" />

      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div 
            ref={badgeRef}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-sm font-medium text-primary shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new opportunities
          </div>

          <h1 
            ref={titleRef}
            className="font-heading text-5xl md:text-7xl font-bold tracking-tighter mb-4"
          >
            Hi, I'm <span className="text-gradient inline-block">Abarna</span>
          </h1>
          
          <h2 
            ref={subtitleRef}
            className="font-heading text-2xl md:text-4xl font-semibold text-muted-foreground mb-6 h-[40px] md:h-[48px] relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center md:items-start"
              >
                {roles[roleIndex]}
              </motion.div>
            </AnimatePresence>
          </h2>

          <p 
            ref={descriptionRef}
            className="max-w-xl text-lg text-muted-foreground mb-10 leading-relaxed font-sans"
          >
            Aspiring Software Engineer with hands-on experience in building AI-powered full-stack applications using React, Next.js, Node.js, FastAPI, and Python. Passionate about Generative AI, Machine Learning, and scalable software engineering.
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              href="#projects" 
              className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 py-6 text-base font-semibold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all w-full sm:w-auto")}
            >
              View My Work <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              href="/Abarna_Resume.pdf" 
              target="_blank"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "rounded-full px-8 py-6 text-base font-semibold glass hover:bg-white/10 transition-all border-white/10 w-full sm:w-auto")}
            >
              <Eye className="mr-2 w-5 h-5" /> Abarna Resume
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div ref={imageRef} className="relative group w-72 h-80 md:w-96 md:h-[420px] rounded-2xl p-2 glass-card">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity blur-md" />
            <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10">
              <img 
                src="/profile.jpg" 
                alt="Abarna Thiyagarajan" 
                className="w-full h-full object-[60%_center] object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://github.com/Abarna25.png";
                }}
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 bg-background border border-border/50 rounded-xl p-3 shadow-xl backdrop-blur-md">
              <p className="text-xs font-mono text-muted-foreground">capturing creativity</p>
              <p className="text-sm font-bold text-foreground">in code & design</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-muted-foreground">
        <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
}
