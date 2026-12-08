"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Sparkles } from "lucide-react";
import { MascotStage } from "@/components/mascot/MascotStage";
import type { MascotAnimationName } from "@/components/mascot/DigitalExplorerModel";
import { shouldUseStaticBaseline } from "@/lib/motion-prefs";
import { useClientValue } from "@/lib/useClientValue";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MascotShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const staticBaseline = useClientValue(shouldUseStaticBaseline, true);
  const [scrollSync, setScrollSync] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualClip, setManualClip] = useState<MascotAnimationName>("Wave");

  useGSAP(
    () => {
      if (staticBaseline || !sectionRef.current) return;
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (scrollSync) {
            setScrollProgress(self.progress);
          }
        },
      });
      return () => trigger.kill();
    },
    { scope: sectionRef, dependencies: [staticBaseline, scrollSync] },
  );

  return (
    <section
      ref={sectionRef}
      id="digital-explorer"
      aria-labelledby="digital-explorer-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-8"
    >
      <div
        className="glass-panel relative overflow-hidden rounded-3xl p-6 backdrop-blur-xl sm:p-10"
        style={{
          backgroundColor: "rgba(5, 16, 32, 0.94)",
          backgroundImage:
            "linear-gradient(145deg, rgba(15, 39, 68, 0.92) 0%, rgba(9, 27, 50, 0.95) 50%, rgba(2, 8, 19, 0.98) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4EEFF]/70 to-transparent"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="ag-badge-cyan inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider">
              <Bot className="h-3.5 w-3.5 text-[#80D8FF]" />
              <span>AI GEEKS · DIGITAL EXPLORER 3D</span>
            </div>

            <h2
              id="digital-explorer-heading"
              className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Meet the <span className="ag-text-gradient">Digital Explorer.</span>
            </h2>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Built in Three.js for the AI GEEKS Chennai platform with metallic sky-blue armor,
              an obsidian sensor visor, Signal Coral beacon, Solar Amber core, Quantum Jade circuits,
              and articulated animation clips. Move your pointer to track gaze, trigger expressions,
              or sync tilt directly to scroll.
            </p>

            {!staticBaseline && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setScrollSync((v) => !v)}
                  aria-pressed={scrollSync}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                    scrollSync ? "ag-btn-primary" : "ag-btn-secondary"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{scrollSync ? "Scroll Sync: On" : "Sync With Scroll"}</span>
                </button>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#020813]/75 p-4 shadow-[inset_0_2px_12px_rgba(2,8,19,0.85)] lg:col-span-7">
            <MascotStage
              mode="showcase"
              activeClip={scrollSync ? "ScrollTransition" : manualClip}
              scrollProgress={scrollProgress}
              onReady={() => {
                if (!scrollSync) setManualClip((prev) => prev);
              }}
            />
            <div
              className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-[10px] uppercase tracking-wider"
              aria-label="Mascot palette roles"
            >
              <span className="inline-flex items-center gap-1.5" style={{ color: "#80D8FF" }}>
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: "#4DA8DA" }} />
                Sky Armor
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: "#FF6B61" }}>
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: "#FF6B61" }} />
                Signal Coral
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: "#FFC247" }}>
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: "#FFC247" }} />
                Solar Amber
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: "#2ECF9B" }}>
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: "#2ECF9B" }} />
                Quantum Jade
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
