"use client";

import Link from "next/link";
import { ArrowLeft, Home, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative z-10 px-6 text-center">
      <div className="glass-card p-10 md:p-14 rounded-3xl max-w-lg w-full flex flex-col items-center border border-border/50 shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/30 rounded-full blur-3xl" />

        <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-6">
          <Terminal className="w-10 h-10 text-primary" />
        </div>

        <h1 className="font-heading text-6xl font-extrabold tracking-tight mb-2 text-foreground">
          404
        </h1>
        <p className="text-xl font-semibold text-secondary mb-4">
          Page Not Found
        </p>
        <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
          The page or route you are looking for doesn't exist or has been moved.
        </p>

        <Link
          href="/"
          className={cn(
            buttonVariants({ size: "lg" }),
            "rounded-full px-8 py-4 font-semibold flex items-center gap-2 group shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          )}
        >
          <Home className="w-4 h-4" />
          <span>Back to Portfolio</span>
          <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
