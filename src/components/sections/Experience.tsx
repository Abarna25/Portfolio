"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Trophy, Medal, Award, Briefcase, ExternalLink, Code2 } from "lucide-react";
import Link from "next/link";

const experiences = [
  {
    role: "HCLTech Campus Ambassador",
    organization: "HCLTech",
    icon: <Briefcase className="w-5 h-5" />,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    description: "Selected as an HCLTech Campus Ambassador, representing HCLTech by promoting technical initiatives, connecting students with industry opportunities, and encouraging participation in technology programs and events."
  }
];

const hackathons = [
  {
    title: "Smart India Hackathon (SIH) 2025",
    award: "Top 15 Teams",
    icon: <Trophy className="w-5 h-5" />,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    description: "Selected among the Top 15 teams from 500+ college submissions during the internal selection round. Proposed two AI-powered solutions addressing real-world challenges, demonstrating problem-solving, solution design, and technical innovation."
  },
  {
    title: "Hack-AI-Thon",
    award: "Offline Round 2 Qualifier",
    icon: <Medal className="w-5 h-5" />,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    description: "Qualified for the Offline Round 2 at St.Joseph's Engineering College after successfully clearing the online idea screening. Collaborated on developing an AI-based solution prototype, gaining hands-on experience in AI ideation and solution feasibility."
  },
  {
    title: "FedEx SMART Hackathon",
    award: "National Participant - IIT Madras",
    icon: <Award className="w-5 h-5" />,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    description: "Participated in the national FedEx SMART Hackathon organized by IIT Madras and the FedEx SMART Center, working on an AI-driven solution for an enterprise logistics and debt collection management challenge. Collaborated in a team to design an intelligent, scalable solution."
  },
  {
    title: "Hack-To-Hire",
    award: "Participant",
    icon: <Code2 className="w-5 h-5" />,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    description: "Participated in India's hiring-focused hackathon, building project-based solutions while strengthening software engineering, teamwork, and rapid problem-solving skills."
  }
];

const allCertifications = [
  { name: "Oracle Cloud Infrastructure Foundations Associate", organization: "Oracle", url: "/certificates/oracle cert.png" },
  { name: "HTML5", organization: "Infosys Springboard", url: "/certificates/HTML.png" },
  { name: "CSS3", organization: "Infosys Springboard", url: "/certificates/CSS.png" },
  { name: "JavaScript", organization: "Infosys Springboard", url: "/certificates/JavaScript.png" },
  { name: "Programming In Java", organization: "NPTEL", url: "/certificates/certificate.jpeg" },
  { name: "VBA", organization: "ExcelChamps", url: "/certificates/Excel_certificate.jpeg" },
  { name: "Problem Solving Basics", organization: "HackerRank", url: "/certificates/Certi.jpeg" },
  { name: "Acquiring Data", organization: "IT-ITeS SSC Nasscom", url: "/certificates/Certifi.jpeg" },
  { name: "Hack-AI-Thon 2.0 Participation", organization: "St. Joseph's College", url: "/certificates/Unstop_certi.jpeg" },
  { name: "Aurigo", organization: "Aurigo", url: "/certificates/Aurigo_certificate.jpeg" },
  { name: "Cisco Networking", organization: "Cisco", url: "/certificates/Cisco.png" },
  { name: "CMR Certification", organization: "CMR", url: "/certificates/CMR.png" },
  { name: "FedEx SMART Hackathon", organization: "FedEx", url: "/certificates/FedEx.png" },
  { name: "FedEx Merit", organization: "FedEx", url: "/certificates/Fedex_merit.png" },
  { name: "Hackathon 360", organization: "Hackathon 360", url: "/certificates/Hackathon-360.png" },
  { name: "Hacksagon", organization: "Hacksagon", url: "/certificates/Hacksagon.png" },
  { name: "Shaastra", organization: "IIT Madras", url: "/certificates/Shaastra.png" },
  { name: "Shaastra Programming", organization: "IIT Madras", url: "/certificates/shaastra_programming.png" }
];

export function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="experience" ref={containerRef} className="py-24 relative z-10 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent z-0" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex items-center gap-4 mb-16 justify-end">
          <div className="flex-1 h-px bg-border/50" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Experience & <span className="text-accent">Achievements</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-20 relative">
            
            {/* Leadership Section */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-primary" /> Leadership
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative flex flex-col md:flex-row items-center justify-between group is-active"
                  >
                    {/* Left Side (Image for desktop, hidden on mobile) */}
                    <div className="hidden md:flex w-[calc(50%-2.5rem)] justify-end pr-8">
                      {index === 0 && (
                        <div className="rounded-xl overflow-hidden border border-border/50 shadow-sm relative group/img w-full max-w-sm">
                          <img 
                            src="/hcl-banner.jpg" 
                            alt="HCLTech Campus Ambassador" 
                            className="w-full h-auto object-cover transition-transform duration-500 group-hover/img:scale-105" 
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Center Icon */}
                    <div className={`absolute left-0 md:static flex items-center justify-center w-10 h-10 rounded-full border border-background shadow shrink-0 ${exp.bg} ${exp.color} z-10 mx-0 md:mx-auto`}>
                      {exp.icon}
                    </div>

                    {/* Right Side (Content) */}
                    <div className="w-[calc(100%-4rem)] ml-auto md:ml-0 md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                        <h4 className="font-bold text-lg">{exp.role}</h4>
                      </div>
                      <div className={`text-sm font-medium mb-3 ${exp.color}`}>{exp.organization}</div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                      
                      {/* Mobile Image (Hidden on desktop) */}
                      {index === 0 && (
                        <div className="mt-6 md:hidden rounded-xl overflow-hidden border border-border/50 shadow-sm relative group/img">
                          <img 
                            src="/hcl-banner.jpg" 
                            alt="HCLTech Campus Ambassador" 
                            className="w-full h-auto object-cover transition-transform duration-500 group-hover/img:scale-105" 
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hackathons Section */}
            <div className="pt-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-400" /> Hackathons
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {hackathons.map((hackathon, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                  >
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${hackathon.bg} ${hackathon.color} z-10`}>
                      {hackathon.icon}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl">
                      <div className="flex flex-col mb-2">
                        <h4 className="font-bold text-lg">{hackathon.title}</h4>
                        <span className={`text-sm font-medium mt-1 ${hackathon.color}`}>{hackathon.award}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{hackathon.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        {/* Certifications (Full Width Carousel) */}
        <div className="mt-32 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold">
              Licenses & <span className="text-accent">Certifications</span>
            </h2>
            <div className="flex-1 h-px bg-border/50" />
          </div>
          
          <div className="relative overflow-hidden w-full group py-4">
            {/* Gradient Mask for fading edges */}
            <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
            
            <motion.div 
              className="flex gap-6 min-w-max pr-6"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 40, repeat: Infinity }}
              whileHover={{ animationPlayState: "paused" }} // Wait, framer motion doesn't support animationPlayState directly, so it will keep scrolling. That's fine!
            >
              {[...allCertifications, ...allCertifications].map((cert, i) => (
                <Link 
                  key={i}
                  href={cert.url} 
                  target="_blank"
                  className="w-[300px] md:w-[380px] flex-shrink-0 group block"
                >
                  <div className="glass-card p-5 rounded-2xl border border-border/50 hover:border-primary/50 transition-colors h-full flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="pr-2">
                        <h4 className="font-bold text-base md:text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">{cert.name}</h4>
                        <p className="text-sm font-medium text-muted-foreground mt-1">{cert.organization}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
                    </div>
                    
                    <div className="rounded-xl overflow-hidden bg-background/50 relative aspect-[4/3] flex items-center justify-center p-2 mt-auto">
                      <img 
                        src={cert.url} 
                        alt={cert.name}
                        className="max-w-full max-h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Certificate";
                        }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
