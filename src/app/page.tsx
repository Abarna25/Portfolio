import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Experience } from "@/components/sections/Experience";
import { GitHubStats } from "@/components/sections/GitHubStats";
import { Contact } from "@/components/sections/Contact";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { AIAssistant } from "@/components/shared/AIAssistant";

export default function Home() {
  return (
    <>
      <CommandPalette />
      <AIAssistant />
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <Experience />
      <GitHubStats />
      <Contact />
    </>
  );
}
