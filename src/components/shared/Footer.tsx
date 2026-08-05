"use client";

import Link from "next/link";
import { Mail, Download } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa6";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-heading font-bold text-xl tracking-tight text-foreground">
              Abarna Thiyagarajan
            </span>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
              Building intelligent software that transforms ideas into real-world AI products.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-4">
              <Link
                href="https://github.com/Abarna25"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary/20 hover:text-white transition-all hover:-translate-y-1"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/abarna-thiyagarajan25"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 hover:text-white transition-all hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="mailto:abarna.thiyagarajan23@gmail.com"
                className="p-2 rounded-full bg-accent/10 text-accent hover:bg-accent/20 hover:text-white transition-all hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </Link>
            </div>
            
            <a 
              href="/Abarna_Resume.pdf" 
              download="Abarna_Thiyagarajan_Resume.pdf"
              className="px-6 py-2.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all text-sm font-semibold flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} Abarna Thiyagarajan. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-primary font-medium">Next.js</span> + <span className="text-primary font-medium">TypeScript</span> + <span className="text-primary font-medium">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
