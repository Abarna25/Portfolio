"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, BookOpen, Code2, Sparkles } from "lucide-react";

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={containerRef} className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div style={{ opacity }} className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="flex-1 h-px bg-border/50" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Bio Column */}
            <motion.div style={{ y }} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am an aspiring Software Engineer with expertise in Full-Stack Development, Artificial Intelligence, and cloud-based application development.
              </p>
              <p>
                Currently pursuing my B.Tech in Information Technology at Bannari Amman Institute of Technology, I specialize in developing end-to-end web platforms using React, Node.js, Express, MySQL, and Supabase while integrating Generative AI to create intelligent, user-centric solutions.
              </p>
              <p>
                I am passionate about system design, scalable architectures, and delivering impactful products through continuous innovation and problem-solving. My goal is to create technology that improves people's lives across healthcare, employability, transportation, and education.
              </p>
              
              <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-sm">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>AI Enthusiast</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border-secondary/20 text-sm">
                  <Code2 className="w-4 h-4 text-secondary" />
                  <span>Full-Stack Builder</span>
                </div>
              </div>
            </motion.div>

            {/* Education & Details Column */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* College */}
              <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] group-hover:bg-primary/20 transition-colors" />
                <div className="flex gap-4 relative z-10">
                  <div className="mt-1 p-3 bg-primary/10 rounded-xl shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      Bannari Amman Institute of Technology
                    </h3>
                    <p className="text-primary font-medium mb-2">B.Tech Information Technology</p>
                    <p className="text-sm text-muted-foreground mb-4">2024 - 2028 | Sathyamangalam, Erode</p>
                    
                    <div className="grid grid-cols-3 gap-2">
                      <div className="text-center p-2 rounded-lg bg-background/50 border border-border/50">
                        <div className="text-xs text-muted-foreground">Sem 1</div>
                        <div className="font-bold text-foreground">9.10</div>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-background/50 border border-border/50">
                        <div className="text-xs text-muted-foreground">Sem 2</div>
                        <div className="font-bold text-foreground">8.17</div>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-background/50 border border-border/50">
                        <div className="text-xs text-muted-foreground">Sem 3</div>
                        <div className="font-bold text-foreground">8.01</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* School */}
              <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-[50px] group-hover:bg-secondary/20 transition-colors" />
                <div className="flex gap-4 relative z-10">
                  <div className="mt-1 p-3 bg-secondary/10 rounded-xl shrink-0">
                    <BookOpen className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      Aristo Public School, CBSE
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">Cuddalore</p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="text-muted-foreground">HSC (12th) - 2023-2024</span>
                        <span className="font-bold text-foreground">90.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">SSLC (10th) - 2021-2022</span>
                        <span className="font-bold text-foreground">93.2%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
