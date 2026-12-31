"use client";

import { useEffect, useRef, useState } from "react";
import site from "@/data/site.json";
import about from "@/data/about.json";
import resume from "@/data/resume.json";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";

export default function Home() {
  const [showResume, setShowResume] = useState(false);
  const [copied, setCopied] = useState(false);
  const resumeDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (showResume && resumeDialog.current && !resumeDialog.current.open) {
      resumeDialog.current.showModal();
    }
  }, [showResume]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen relative overflow-x-clip bg-[#090d16] text-[#f8fafc]">
      <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" />
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />
      <div className="ambient-glow-3" />

      <nav className="sticky top-0 z-50 border-b border-[#1e293b]/80 bg-[#090d16]/85 backdrop-blur-md transition-all">
        <div className="mx-auto w-[80%] px-4 py-3.5 flex items-center justify-between">
          <a href="#home" className="font-mono text-base font-bold flex items-center gap-1.5 group">
            <span className="text-[#06b6d4]">&gt;</span>
            <span className="text-white group-hover:text-[#60a5fa] transition-colors">akshat</span>
            <span className="text-[#f59e0b]">.dev</span>
          </a>
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94a3b8]">
            {site.navigation.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-[#38bdf8] transition-colors relative py-1">
                {n.label}
              </a>
            ))}
          </div>
          <a href="#resume" className="rounded-lg border border-[#3b82f6]/50 bg-[#3b82f6]/10 px-4 py-1.5 text-xs font-mono font-semibold text-[#60a5fa] hover:bg-[#3b82f6] hover:text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all">
            Resume ↗
          </a>
        </div>
      </nav>

      <Hero />
      <Skills />
      <Projects />
      <Journey />
      <Education />
      <Achievements />

      <section id="about" className="relative z-10 mx-auto w-[80%] px-4 py-20">
        <div className="card-glow rounded-2xl p-8 md:p-10 border border-[#3b82f6]/25 relative overflow-hidden">
          <div className="text-xs font-mono font-semibold text-[#38bdf8] uppercase tracking-wider mb-2">
            // 06. Background &amp; Philosophy
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">About Me</h2>
          <p className="max-w-3xl text-[#cbd5e1] text-base md:text-lg leading-relaxed">
            {about.about}
          </p>
        </div>
      </section>

      <section id="resume" className="relative z-10 mx-auto w-[80%] px-4 py-20">
        <div className="rounded-2xl border border-[#1e293b] bg-gradient-to-b from-[#101726] to-[#090d16] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono font-semibold text-[#f59e0b] uppercase tracking-wider mb-1.5">
              // Official Document
            </div>
            <h2 className="text-3xl font-bold text-white">{resume.title}</h2>
            <p className="text-[#94a3b8] text-sm mt-1">
              Version {resume.version} · Updated {resume.updated}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setShowResume(true)} className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all">
              View In-Browser ↗
            </button>
            <a href={resume.path} download={resume.downloadName} className="rounded-lg border border-[#334155] bg-[#182238] px-5 py-2.5 text-sm font-medium text-[#e2e8f0] hover:border-[#f59e0b] hover:text-[#fbbf24] hover:scale-[1.02] active:scale-[0.98] transition-all">
              Download PDF ↓
            </a>
          </div>
        </div>

        {showResume && (
          <dialog
            ref={resumeDialog}
            onClose={() => setShowResume(false)}
            aria-labelledby="resume-dialog-title"
            data-lenis-prevent
            className="fixed inset-0 m-auto h-[85dvh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-xl border border-[#3b82f6]/40 bg-[#101726] text-white shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-md"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1e293b] bg-[#0c1220]">
                <span id="resume-dialog-title" className="font-mono text-sm text-[#fbbf24] font-medium">{resume.title}</span>
                <button onClick={() => resumeDialog.current?.close()} className="text-xs font-mono uppercase bg-[#1e293b] text-[#94a3b8] hover:text-white hover:bg-red-500/20 px-3 py-1 rounded transition-colors">
                  Close ✕
                </button>
              </div>
              <iframe src={resume.path} className="flex-1 w-full bg-white" title="Resume" />
            </div>
          </dialog>
        )}
      </section>

      <section id="contact" className="relative z-10 mx-auto w-[80%] px-4 py-20">
        <div className="relative rounded-2xl border border-[#3b82f6]/30 bg-gradient-to-br from-[#101726] via-[#0d1424] to-[#090d16] p-8 md:p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="text-xs font-mono font-semibold text-[#06b6d4] uppercase tracking-wider mb-2">
            // Let&apos;s Connect
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Ready to collaborate or have an opportunity?
          </h2>
          <p className="text-[#94a3b8] max-w-xl text-base mb-8">
            My inbox is always open. Whether you have an engineering role, a question, or just want to chat tech, reach out!
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href={`mailto:${site.email}`} className="rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Send Email →
            </a>
            <button onClick={copyEmail} className="rounded-lg border border-[#334155] bg-[#182238] px-5 py-2.5 text-sm font-medium text-[#e2e8f0] hover:border-[#f59e0b] hover:text-[#fbbf24] hover:scale-[1.02] active:scale-[0.98] transition-all">
              {copied ? "✓ Copied to Clipboard!" : "Copy Email"}
            </button>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-[#1e293b] px-4 py-2.5 text-sm font-mono text-[#94a3b8] hover:text-white hover:border-[#38bdf8] transition-all">
              GitHub ↗
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-[#1e293b] px-4 py-2.5 text-sm font-mono text-[#94a3b8] hover:text-[#60a5fa] hover:border-[#60a5fa] transition-all">
              LinkedIn ↗
            </a>
            <a href={site.leetcode} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-[#1e293b] px-4 py-2.5 text-sm font-mono text-[#94a3b8] hover:border-[#fbbf24] hover:text-[#fbbf24] transition-all">
              LeetCode ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#1e293b] mt-12 bg-[#090d16]">
        <div className="mx-auto w-[80%] px-4 py-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#64748b] gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[#06b6d4]">&gt;</span>
            <span>{site.footer.copyright}</span>
          </div>
          <a href="#home" className="text-[#94a3b8] hover:text-[#38bdf8] transition-colors flex items-center gap-1">
            <span>Back to top</span> ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
