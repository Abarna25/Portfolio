"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  type: "bot" | "user";
  text: string;
}

const predefinedResponses: Record<string, string> = {
  "who is abarna?": "Abarna Thiyagarajan is an AI Application Developer and Full-Stack Developer studying at Bannari Amman Institute of Technology (2024-2028). She specializes in building AI-powered applications and scalable software.",
  "show ai projects": "Abarna's project highlights:\n1. EmployIQ: AI-Powered Employability Intelligence Platform\n2. NeuroDrive AI: Intelligent Driver Assistance & Road Safety Platform\n3. FleetIQ AI: Intelligent Fleet Management Platform\n4. Vikshana: AI-Powered Investigation Intelligence Platform",
  "skills": "Abarna's technical skills include:\n- Languages: Python, Java, C, C++, JavaScript\n- Frontend: React.js, HTML, CSS, Tailwind CSS, Bootstrap, TypeScript\n- Backend: Node, Express, FastAPI\n- Database: MySQL, PostgreSQL, Supabase, Firebase\n- Cloud/Tools: Vercel, Render, Railway, Netlify, Git, GitHub, Postman\n- AI: Gemini API, OpenAI API, OpenCV, Prompt Engineering",
  "achievements": "Key achievements:\n- Smart India Hackathon (SIH) 2025: Top 15 teams from 500+ submissions\n- HCLTech Campus Ambassador\n- Hack-AI-Thon: Qualified for Offline Round 2\n- FedEx SMART Hackathon at IIT Madras participant\n- Hack-To-Hire participant",
  "education": "Abarna is pursuing B.Tech in IT at Bannari Amman Institute of Technology (2024-2028) with CGPA - S1: 9.10, S2: 8.17, S3: 8.01, S4: 8.43. She completed school at Aristo Public School (10th: 93.2%, 12th: 90.2%).",
  "hackathons": "She has participated in major hackathons including Smart India Hackathon (SIH) 2025 (Top 15), Hack-AI-Thon (Round 2 Qualifier), FedEx SMART Hackathon (IIT Madras), and Hack-To-Hire.",
  "career interests": "Abarna is passionate about Generative AI, Machine Learning, computer vision, system design, and building scalable software engineering solutions.",
};

const defaultResponse = "I'm Abarna's AI Assistant. I can tell you about her projects, skills, education, or achievements. Try asking 'Who is Abarna?' or 'Show AI projects'.";

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", type: "bot", text: "Hi! I'm Abarna's AI assistant. How can I help you learn more about her?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { id: Date.now().toString(), type: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      const lowerInput = userMsg.toLowerCase();
      let responseText = defaultResponse;

      // Simple keyword matching for demo purposes
      for (const [key, value] of Object.entries(predefinedResponses)) {
        if (lowerInput.includes(key.replace('?', '')) || key.includes(lowerInput.replace('?', ''))) {
          responseText = value;
          break;
        }
      }
      
      // Additional fallback matching
      if (responseText === defaultResponse) {
        if (lowerInput.includes("project")) responseText = predefinedResponses["show ai projects"];
        else if (lowerInput.includes("skill") || lowerInput.includes("tech")) responseText = predefinedResponses["skills"];
        else if (lowerInput.includes("hackathon") || lowerInput.includes("sih")) responseText = predefinedResponses["hackathons"];
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), type: "bot", text: responseText }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="w-6 h-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] glass-card rounded-2xl overflow-hidden shadow-2xl flex flex-col z-[100] border-primary/20"
          >
            {/* Header */}
            <div className="bg-primary/10 p-4 border-b border-primary/20 flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-2 rounded-full">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">AI Assistant</h3>
                  <p className="text-xs text-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.type === "user" 
                      ? "bg-primary text-white rounded-tr-sm" 
                      : "bg-background/80 border border-border/50 text-foreground rounded-tl-sm whitespace-pre-line"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-background/80 border border-border/50 p-3 rounded-2xl rounded-tl-sm flex gap-1">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts */}
            {messages.length < 3 && (
              <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-none whitespace-nowrap">
                <button onClick={() => setInput("Who is Abarna?")} className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors">Who is Abarna?</button>
                <button onClick={() => setInput("Show AI projects")} className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors">Show AI projects</button>
                <button onClick={() => setInput("Skills")} className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors">Skills</button>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-background/50 border-t border-border/50 backdrop-blur-md">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full bg-background/80 border border-border/50 rounded-full pl-4 pr-12 py-2.5 text-sm focus:outline-none focus:border-primary/50 text-foreground"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 p-1.5 bg-primary text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
                >
                  <Send className="w-3 h-3 translate-x-px translate-y-px" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
