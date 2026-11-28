"use client";

import Link from "next/link";
import { SectionLabel } from "../ui/section-label";

import AsciiWaveBackground from "@/components/background/AsciiWaveBackground";
import { CurvyBox } from "@/components/background/hero-background";
import { FolderGit2 } from "lucide-react";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.2-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.5 5.5 0 0 0-.2 3.8 5.5 5.5 0 0 0-1.5 3.8c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

import meImage from "../../public/me1.png";

export default function About() {
  return (
    <section className="about-section" id="about">
      {/* ============================================================
          TOP HEADING
      ============================================================ */}

      <div className="about-heading">
        <div className="about-heading-content">
          <SectionLabel
            index="03"
            total="06"
            label="ABOUT ME"
          />

          {/* <h2>A little about me.</h2>

          <p>
            A short introduction to who I am, what I build,
            and what I enjoy working on.
          </p> */}
        </div>
      </div>

      {/* ============================================================
          MAIN TWO COLUMN SYSTEM
      ============================================================ */}

      <div className="about-system">
        {/* ==========================================================
            COLUMN 1 — IMAGE / ASCII
        ========================================================== */}

        <div className="about-image-column">
          <div className="about-image-placeholder">
            <AsciiWaveBackground
              opacity={0.9}
              speed={0.005} 
              density={6}
            />

            <img
              src={meImage.src}
              alt="Prabhakaran Vijay, AI/ML Engineer and Full Stack Developer"
              width={400}
              height={400}
            />
          </div>
        </div>

        {/* ==========================================================
            COLUMN 2 — ABOUT CONTENT
        ========================================================== */}

        <div className="about-content-column">
          <div className="about-content">
            {/* <p>
              I'm Prabhakaran, an AI/ML and full-stack developer
              interested in building intelligent systems and
              thoughtful digital experiences.
            </p>

            <p>
              I enjoy working across the stack — from frontend
              interfaces and backend systems to machine learning,
              infrastructure, and everything in between.
            </p> */}

            <p>
              Hi, I’m Prabhakaran Vijay, a final-year CSE student at Alliance University with a deep passion for AI, web development, and automation.
            </p>
            <p>
              I enjoy combining diverse technologies from React and Node.js to TensorFlow and Kubernetes, to build meaningful solutions. When I’m not coding, you’ll find me lost in books, spending time with my cats, riding bikes and cars, or heading off on a trek or hike. I’m also multilingual, speaking English, Tamil, Telugu, and Hindi, and a big fan of anime.
            </p>
            <p>
              As a team leader and lifelong learner, I’m driven by curiosity and the desire to create impactful technology. If you’re interested in collaborating, hiring, or just chatting about tech, I’d love to hear from you! 😊
            </p>



          </div>
          <CurvyBox className="bottom-0 w-full flex h-14 sm:h-16 divide-x divide-border border-x-0 border-b-0">
            <a href="https://github.com/PrabhakaranVijay" target="_blank" rel="noopener noreferrer" className="pointer-events-auto flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-2 text-muted-foreground hover:text-[var(--accent)] hover:bg-white/5 transition-colors">
              <GithubIcon className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/prabhakaran-vijay" target="_blank" rel="noopener noreferrer" className="pointer-events-auto flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-2 text-muted-foreground hover:text-[var(--accent)] hover:bg-white/5 transition-colors">
              <LinkedinIcon className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">LinkedIn</span>
            </a>
            <Link href="/projects" className="pointer-events-auto flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-2 text-muted-foreground hover:text-[var(--accent)] hover:bg-white/5 transition-colors">
              <FolderGit2 className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">Projects</span>
            </Link>
          </CurvyBox>
        </div>
      </div>
    </section>
  );
}