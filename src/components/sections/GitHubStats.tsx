"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GitCommit, GitPullRequest, Star, GitFork, Users, ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";

const codingProfiles = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/Abarna_T/",
    username: "Abarna_T",
    color: "hover:border-yellow-500/50 hover:bg-yellow-500/10"
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/profile/abarnat_it24",
    username: "abarnat_it24",
    color: "hover:border-green-500/50 hover:bg-green-500/10"
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/abarna_abu23",
    username: "abarna_abu23",
    color: "hover:border-amber-700/50 hover:bg-amber-700/10"
  }
];

const FALLBACK_REPOS = [
  {
    id: 1,
    name: "EmployIQ",
    html_url: "https://github.com/Abarna25/EmployIQ",
    description: "AI-Powered Employability Intelligence Platform. Automates portfolio compilation, predicts employability, and evaluates ATS compatibility.",
    language: "TypeScript",
    stargazers_count: 5,
    forks_count: 2,
  },
  {
    id: 2,
    name: "NeuroDrive_AI",
    html_url: "https://github.com/Abarna25/NeuroDrive_AI",
    description: "Intelligent Driver Assistance & Road Safety Platform integrating computer vision and deep learning models.",
    language: "Python",
    stargazers_count: 4,
    forks_count: 1,
  },
  {
    id: 3,
    name: "FleetIQ_AI",
    html_url: "https://github.com/Abarna25/FleetIQ_AI",
    description: "Intelligent Fleet Management Platform for predictive maintenance, driver analytics, and fuel optimization.",
    language: "TypeScript",
    stargazers_count: 4,
    forks_count: 1,
  },
  {
    id: 4,
    name: "Vikshana",
    html_url: "https://github.com/Abarna25/Vikshana",
    description: "AI-Powered Investigation Intelligence Platform empowering teams with fast data processing and entity correlation.",
    language: "JavaScript",
    stargazers_count: 3,
    forks_count: 1,
  },
];

const FALLBACK_STATS = {
  followers: 5,
  public_repos: 12,
  total_stars: 16,
  total_forks: 5,
};

export function GitHubStats() {
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [topRepos, setTopRepos] = useState<any[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);

  const containerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    async function fetchGitHubStats() {
      try {
        // Fetch user data
        const userRes = await fetch("https://api.github.com/users/Abarna25");
        if (!userRes.ok) throw new Error(`User API error: ${userRes.status}`);
        const userData = await userRes.json();
        
        // Fetch repositories
        const reposRes = await fetch("https://api.github.com/users/Abarna25/repos?per_page=100&sort=updated");
        if (!reposRes.ok) throw new Error(`Repos API error: ${reposRes.status}`);
        const reposData = await reposRes.json();
        
        if (Array.isArray(reposData) && reposData.length > 0) {
          let stars = 0;
          let forks = 0;
          
          reposData.forEach((repo) => {
            stars += repo.stargazers_count || 0;
            forks += repo.forks_count || 0;
          });
          
          // Sort repos by stars and take top 4
          const sorted = [...reposData].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
          setTopRepos(sorted.slice(0, 4));
          
          setStats({
            followers: userData.followers ?? FALLBACK_STATS.followers,
            public_repos: userData.public_repos ?? FALLBACK_STATS.public_repos,
            total_stars: stars || FALLBACK_STATS.total_stars,
            total_forks: forks || FALLBACK_STATS.total_forks,
          });
        }
      } catch (error) {
        console.warn("GitHub API rate limited or offline. Using cached portfolio stats:", error);
        // Retain fallback stats and top repos
        setStats(FALLBACK_STATS);
        setTopRepos(FALLBACK_REPOS);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubStats();
  }, []);

  return (
    <section id="github" ref={containerRef} className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-foreground/20 text-sm mb-4">
              <Github className="w-4 h-4 text-foreground" />
              <span>Open Source Activity</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold">
              GitHub <span className="text-foreground/70">Stats</span>
            </h2>
          </div>
          
          {/* Stats Overview */}
          <div className="flex gap-4 w-full md:w-auto">
            <StatCard icon={<Users />} value={stats.followers} label="Followers" loading={loading} />
            <StatCard icon={<GitCommit />} value={stats.public_repos} label="Repositories" loading={loading} />
          </div>
        </div>

        {/* Top Repositories */}
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-500" /> Pinned / Top Repositories
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl glass-card animate-pulse" />
            ))
          ) : (
            topRepos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl flex flex-col hover:border-foreground/30 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-foreground group-hover:text-primary transition-colors truncate max-w-[80%]">
                    {repo.name}
                  </h4>
                  <Github className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                  {repo.description || "No description provided."}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary" /> {repo.language || "Mixed"}
                  </span>
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks_count}</span>
                  </div>
                </div>
              </motion.a>
            ))
          )}
        </div>

        {/* Coding Profiles */}
        <div className="mt-16">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
             Coding Profiles
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {codingProfiles.map((profile, index) => (
              <a 
                key={index} 
                href={profile.url} 
                target="_blank"
                rel="noopener noreferrer"
                className={`block p-6 rounded-2xl glass-card transition-all group ${profile.color}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-lg group-hover:text-white transition-colors">{profile.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">@{profile.username}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-16 flex justify-center">
          <div className="glass-card p-4 rounded-xl overflow-x-auto w-full max-w-4xl flex justify-center border border-border/50 bg-background/80 backdrop-blur-md">
            <img 
              src="https://leetcard.jacoblin.cool/Abarna_T?ext=heatmap" 
              alt="Abarna's LeetCode Stats" 
              className="w-full h-auto min-w-[600px] object-cover opacity-90 rounded-xl dark:invert-0"
              style={{ filter: "brightness(0.9)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, value, label, loading }: { icon: React.ReactNode, value: number, label: string, loading: boolean }) {
  return (
    <div className="glass p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 border-border/50">
      <div className="text-muted-foreground">
        {icon}
      </div>
      {loading ? (
        <div className="w-8 h-6 bg-border/50 animate-pulse rounded" />
      ) : (
        <span className="font-heading font-bold text-2xl text-foreground">{value}</span>
      )}
      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</span>
    </div>
  );
}
