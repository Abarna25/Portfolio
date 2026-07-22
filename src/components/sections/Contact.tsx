"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Send, Mail, Phone, MapPin } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    
    // Simulate API call for now (EmailJS/Resend would go here)
    setTimeout(() => {
      setFormStatus("success");
      // Reset form logic would go here
    }, 1500);
  };

  return (
    <section id="contact" ref={containerRef} className="py-24 relative z-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-accent/10 rounded-full blur-[120px] pointer-events-none z-[-1]" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Email</p>
                    <a href="mailto:abarna.thiyagarajan23@gmail.com" className="text-foreground hover:text-primary transition-colors font-medium">
                      abarna.thiyagarajan23@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Phone</p>
                    <a href="tel:9345524510" className="text-foreground hover:text-secondary transition-colors font-medium">
                      +91 9345524510
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Location</p>
                    <p className="text-foreground font-medium">
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-border/50">
                <p className="text-sm font-medium text-muted-foreground mb-4">Social Profiles</p>
                <div className="flex gap-4">
                  <Link 
                    href="https://github.com/Abarna25" 
                    target="_blank" 
                    className="p-3 rounded-full glass border border-border/50 text-foreground hover:bg-white hover:text-black transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </Link>
                  <Link 
                    href="https://www.linkedin.com/in/abarna-thiyagarajan25" 
                    target="_blank" 
                    className="p-3 rounded-full glass border border-border/50 text-foreground hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-foreground">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
                  placeholder="Project Inquiry"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground resize-none"
                  placeholder="Hello, I would like to talk about..."
                />
              </div>

              <Button 
                type="submit" 
                disabled={formStatus === "submitting" || formStatus === "success"}
                className="w-full rounded-xl py-6 text-base font-semibold transition-all relative overflow-hidden"
              >
                <span className={`flex items-center gap-2 transition-transform duration-300 ${formStatus === "submitting" ? "-translate-y-12" : ""}`}>
                  Send Message <Send className="w-4 h-4" />
                </span>
                
                {formStatus === "submitting" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-primary">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  </span>
                )}

                {formStatus === "success" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-green-500 text-white">
                    Message Sent Successfully!
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
