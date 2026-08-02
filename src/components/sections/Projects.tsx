"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "EmployIQ",
    subtitle: "AI-Powered Employability Intelligence Platform",
    description: "An enterprise-grade AI platform that automates portfolio compilation, predicts employability, evaluates ATS compatibility, and delivers personalized career recommendations using explainable AI.",
    features: ["ATS Resume Analyzer", "AI Resume Builder", "Semantic Skill Matching", "Predictive Employability Score", "Recruiter Dashboard"],
    tech: ["Next.js", "React", "TypeScript", "FastAPI", "Supabase", "PostgreSQL", "Python", "ML", "NLP"],
    github: "https://github.com/Abarna25/EmployIQ",
    demo: "https://github.com/Abarna25/EmployIQ",
    color: "from-primary/20 to-transparent",
    accent: "text-primary"
  },
  {
    title: "NeuroDrive AI",
    subtitle: "Intelligent Driver Assistance & Road Safety Platform",
    description: "A real-time AI driver assistance system integrating computer vision and deep learning models with an interactive dashboard for predictive road safety analytics.",
    features: ["Drowsiness Detection", "Distraction Monitoring", "Road Sign Recognition", "Collision Prediction", "Safety Dashboard"],
    tech: ["Python", "OpenCV", "YOLO", "TensorFlow", "Flask/FastAPI", "React"],
    github: "https://github.com/Abarna25/NeuroDrive_AI",
    demo: "https://github.com/Abarna25/NeuroDrive_AI",
    color: "from-secondary/20 to-transparent",
    accent: "text-secondary"
  },
  {
    title: "FleetIQ AI",
    subtitle: "Intelligent Fleet Management Platform",
    description: "A comprehensive solution for managing vehicle fleets, focusing on predictive maintenance, driver analytics, fuel optimization, and AI-driven route planning.",
    features: ["Predictive Maintenance", "Driver Analytics", "Fuel Optimization", "AI Route Planning", "Fleet Dashboard"],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "Supabase", "PostgreSQL", "FastAPI", "Python", "ML"],
    github: "https://github.com/Abarna25/FleetIQ_AI",
    demo: "https://github.com/Abarna25/FleetIQ_AI",
    color: "from-blue-500/20 to-transparent",
    accent: "text-blue-500"
  },
  {
    title: "Vikshana",
    subtitle: "AI-Powered Investigation Intelligence Platform",
    description: "An advanced investigation intelligence platform empowering teams with fast data processing, automated entity correlation, and deep ML analytics.",
    features: ["Investigation Intelligence", "Case Analytics", "Zoho Catalyst Integration", "QuickML GLM Processing", "ZCQL Query Engine"],
    tech: ["React", "Node.js", "Express.js", "Zoho Catalyst", "ZCQL", "QuickML GLM"],
    github: "https://github.com/Abarna25/Vikshana",
    demo: "https://github.com/Abarna25/Vikshana",
    color: "from-accent/20 to-transparent",
    accent: "text-accent"
  }
];

export function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  
  return (
    <section id="projects" ref={containerRef} className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Featured <span className="text-secondary">Projects</span>
          </h2>
          <div className="flex-1 h-px bg-border/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative rounded-3xl overflow-hidden glass-card border-border/50 flex flex-col h-full"
    >
      {/* Dynamic Background Gradient */}
      <div className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b ${project.color} opacity-50 transition-opacity group-hover:opacity-100 z-0`} />
      
      <div className="p-8 relative z-10 flex-grow flex flex-col">
        <h3 className="text-3xl font-heading font-bold mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className={`${project.accent} font-medium mb-4`}>{project.subtitle}</p>
        
        <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
          {project.description}
        </p>
        
        {/* Features Preview */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-2">Key Features:</p>
          <ul className="grid grid-cols-2 gap-2">
            {project.features.slice(0, 4).map((feature: string, i: number) => (
              <li key={i} className="text-xs text-muted-foreground flex items-center gap-1.5">
                <div className={`w-1 h-1 rounded-full bg-current ${project.accent}`} />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-8 mt-auto">
          {project.tech.map((tech: string, i: number) => (
            <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-background/50 border border-border/50 text-muted-foreground">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-border/50 mt-auto">
          <Link href={project.github} target="_blank" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-full glass hover:bg-white/10 transition-colors")}>
            <Github className="w-4 h-4 mr-2" /> Code
          </Link>
          <Link href={`/projects/${project.title.toLowerCase().replace(/\s+/g, '-')}`} className={cn(buttonVariants({ size: "sm" }), "rounded-full ml-auto group/btn")}>
            Case Study <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
