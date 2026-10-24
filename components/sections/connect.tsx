"use client";

import { useEffect, useState } from "react";
import PatternWaves from "../background/PatternWaves";
import { SectionLabel } from "../ui/section-label";

export default function Connect() {
  const [accentColor, setAccentColor] = useState("var(--accent)");

  useEffect(() => {
    const updateAccentColor = () => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim();

      if (value) setAccentColor(value);
    };

    updateAccentColor();

    const observer = new MutationObserver(updateAccentColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="connect-section" id="connect">
      <div className="connect-heading">
        <div className="connect-heading-content">
          <SectionLabel
            index="04"
            total="05"
            label="CONNECT"
          />
        </div>
      </div>

      <div className="connect-panel">
        <div className="connect-pattern-waves" aria-hidden="true">
          <PatternWaves
            preset="silk"
            color={accentColor}
            backgroundColor="transparent"
            fade="edges"
            spacing={9}
            markSize={0.8}
            depth={0.9}
            shine={0.8}
            contrast={1.1}
            speed={0.35}
            direction={20}
            opacity={0.9}
            fadeSize={0.5}
          />
        </div>

        <div className="connect-content">
          <p className="connect-kicker">LET&apos;S CONNECT.</p>
          <h2 className="connect-title">
            Got an interesting idea?
            <br />
            Let&apos;s talk about it.
          </h2>

          <form className="connect-form">
            <label className="sr-only" htmlFor="connect-email">
              Your email address
            </label>
            <input
              id="connect-email"
              name="email"
              type="email"
              placeholder="your@email.com"
              autoComplete="email"
              required
            />
            <button type="submit" aria-label="Send your email">
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="connect-note">I&apos;ll reach out personally.</p>
        </div>
      </div>
    </section>
  );
}