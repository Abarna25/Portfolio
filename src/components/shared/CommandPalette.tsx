"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Search, User, Briefcase, Code, Terminal, Award, Mail, FileText } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-[15vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-xl relative z-[101]"
          >
            <Command className="w-full bg-background border border-border/50 rounded-xl overflow-hidden shadow-2xl glass-card">
              <div className="flex items-center border-b border-border/50 px-3">
                <Search className="w-5 h-5 text-muted-foreground shrink-0 mr-2" />
                <Command.Input 
                  placeholder="Type a command or search..." 
                  className="w-full bg-transparent border-0 outline-none focus:ring-0 py-4 text-foreground placeholder:text-muted-foreground"
                />
                <div className="text-xs border border-border/50 rounded px-1.5 py-0.5 text-muted-foreground ml-2">ESC</div>
              </div>
              <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                  No results found.
                </Command.Empty>

                <Command.Group heading="Navigation" className="text-xs text-muted-foreground px-2 py-1">
                  <Command.Item onSelect={() => runCommand(() => router.push("/"))} className="cmdk-item">
                    <User className="w-4 h-4 mr-2" /> Home
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/#about"))} className="cmdk-item">
                    <User className="w-4 h-4 mr-2" /> About Me
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/#projects"))} className="cmdk-item">
                    <Briefcase className="w-4 h-4 mr-2" /> Projects
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/#skills"))} className="cmdk-item">
                    <Code className="w-4 h-4 mr-2" /> Tech Stack
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/#experience"))} className="cmdk-item">
                    <Award className="w-4 h-4 mr-2" /> Experience & Achievements
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/#github"))} className="cmdk-item">
                    <Terminal className="w-4 h-4 mr-2" /> GitHub Stats
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/#contact"))} className="cmdk-item">
                    <Mail className="w-4 h-4 mr-2" /> Contact
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="h-px bg-border/50 my-2" />

                <Command.Group heading="Social & Links" className="text-xs text-muted-foreground px-2 py-1">
                  <Command.Item onSelect={() => runCommand(() => window.open("https://github.com/Abarna25", "_blank"))} className="cmdk-item">
                    <Github className="w-4 h-4 mr-2" /> GitHub Profile
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => window.open("https://www.linkedin.com/in/abarna-thiyagarajan25", "_blank"))} className="cmdk-item">
                    <Linkedin className="w-4 h-4 mr-2" /> LinkedIn Profile
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => window.open("/Abarna_Resume.pdf", "_blank"))} className="cmdk-item">
                    <FileText className="w-4 h-4 mr-2" /> Abarna Resume
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
