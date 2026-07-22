"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Terminal, 
  Layout, 
  Server, 
  Database, 
  Cloud, 
  Wrench, 
  BrainCircuit 
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Terminal className="w-5 h-5 text-primary" />,
    skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript"],
  },
  {
    title: "AI Technologies",
    icon: <BrainCircuit className="w-5 h-5 text-accent" />,
    skills: ["Gemini API", "OpenAI API", "OpenCV", "TensorFlow", "YOLO", "Prompt Engineering"],
  },
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5 text-secondary" />,
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    icon: <Server className="w-5 h-5 text-blue-400" />,
    skills: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    title: "Database",
    icon: <Database className="w-5 h-5 text-green-400" />,
    skills: ["MySQL", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    title: "Cloud & Deployment",
    icon: <Cloud className="w-5 h-5 text-sky-400" />,
    skills: ["Vercel", "Render", "Railway", "Netlify"],
  },
  {
    title: "Developer Tools",
    icon: <Wrench className="w-5 h-5 text-orange-400" />,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  }
];

export function TechStack() {
  const containerRef = useRef<HTMLElement>(null);
  
  return (
    <section id="skills" ref={containerRef} className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-sm mb-4">
            <BrainCircuit className="w-4 h-4 text-primary" />
            <span>Technical Proficiency</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A comprehensive toolkit of languages, frameworks, and AI technologies I use to build scalable, intelligent applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass-card p-6 rounded-2xl group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-background/50 border border-border/50 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-bold text-foreground">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 text-xs font-medium rounded-full bg-background border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default"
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
}
