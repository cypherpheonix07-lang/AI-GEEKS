"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useClientValue } from "@/lib/useClientValue";
import { useLiteModeToggle } from "@/lib/useLiteModeToggle";
import { shouldSuggestLiteMode, litePromptOverride } from "@/lib/motion-prefs";
import { RollingText } from "@/components/motion/RollingText";
import { MascotStage } from "@/components/mascot/MascotStage";
import { siteConfig, uiCopy } from "@/site.config";

/** Set when the lite-mode prompt is dismissed (here or in the pre-hydration
 *  boot preloader in app/layout.tsx), so it doesn't re-nag within the session. */
const PROMPT_DISMISSED_KEY = "devfest-lite-prompt-dismissed";

type LoaderProps = {
  loadingComplete: boolean;
  playIntro: boolean;
  slowLoad: boolean;
  onEnter: () => void;
  onReveal: () => void;
  onDismiss: () => void;
};

/**
 * Full-screen AI GEEKS Digital Explorer intro overlay.
 * Replaces the legacy white-field Google dots -> DevFest brackets morph with
 * an `#020813` metallic sky-blue stage featuring the 3D Digital Explorer mascot.
 */
export function Loader({ loadingComplete, playIntro, slowLoad, onEnter, onReveal, onDismiss }: LoaderProps) {
  const mounted = useClientValue(() => true, false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const liteLinkRef = useRef<HTMLButtonElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const [ctaReady, setCtaReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [promptDismissed, setPromptDismissed] = useState(false);
  const { setLite } = useLiteModeToggle();

  const bootPromptDismissed = useClientValue(() => {
    try {
      return sessionStorage.getItem(PROMPT_DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  }, false);

  function dismissPrompt() {
    setPromptDismissed(true);
    try {
      sessionStorage.setItem(PROMPT_DISMISSED_KEY, "1");
    } catch {
      /* private mode / storage disabled */
    }
  }

  const suggestLite = useClientValue(shouldSuggestLiteMode, false);
  const promptOverride = useClientValue(litePromptOverride, null);
  const showLitePrompt =
    playIntro &&
    !ctaReady &&
    !promptDismissed &&
    !bootPromptDismissed &&
    (promptOverride ?? (slowLoad || suggestLite));

  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  // Hand off once loading completes: reveal CTA on first visit, or fade out on refresh.
  useEffect(() => {
    if (!loadingComplete) return;
    if (playIntro) {
      const id = window.setTimeout(() => setCtaReady(true), 450);
      return () => window.clearTimeout(id);
    }
    const root = rootRef.current;
    if (!root) {
      onDismissRef.current();
      return;
    }
    const tween = gsap.to(root, {
      autoAlpha: 0,
      duration: 0.65,
      ease: "power2.out",
      onComplete: () => onDismissRef.current(),
    });
    return () => {
      tween.kill();
    };
  }, [loadingComplete, playIntro]);

  useGSAP(
    () => {
      if (!ctaReady || !ctaRef.current) return;
      const targets = [ctaRef.current, liteLinkRef.current].filter(
        (el): el is HTMLButtonElement => el !== null,
      );
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" },
      );
      ctaRef.current.focus({ preventScroll: true });
    },
    { scope: rootRef, dependencies: [ctaReady] },
  );

  useGSAP(
    () => {
      if (!showLitePrompt || !promptRef.current) return;
      gsap.fromTo(
        promptRef.current,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
      );
    },
    { scope: rootRef, dependencies: [showLitePrompt] },
  );

  function handleSwitchToLite() {
    onDismiss();
    setLite(true);
  }

  const handleEnter = () => {
    if (entered) return;
    setEntered(true);
    onEnter();

    const root = rootRef.current;
    if (!root) {
      onReveal();
      return;
    }

    if (ctaRef.current) gsap.to(ctaRef.current, { autoAlpha: 0, duration: 0.25, ease: "power1.out" });
    if (liteLinkRef.current) gsap.to(liteLinkRef.current, { autoAlpha: 0, duration: 0.25, ease: "power1.out" });

    const tl = gsap.timeline({ onComplete: onReveal });
    if (stageWrapRef.current) {
      tl.to(stageWrapRef.current, { scale: 1.18, autoAlpha: 0, duration: 0.75, ease: "power2.inOut" }, 0);
    }
    tl.to(root, { autoAlpha: 0, duration: 0.65, ease: "power2.out" }, 0.45);
  };

  if (!mounted) return null;

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-label={`${siteConfig.name}${uiCopy.loader.introAriaSuffix}`}
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center gap-3 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#091B32_0%,#051020_48%,#020813_100%)] px-4"
      style={{ contain: "paint" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#163B63]/55 via-[#4DA8DA]/25 to-[#C4EEFF]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[85px]"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(77,168,218,0.28), rgba(255,107,97,0.12) 42%, rgba(255,194,71,0.10) 68%, rgba(46,207,155,0.14) 100%)",
        }}
      />

      <p role="status" aria-live="polite" className="sr-only">
        {ctaReady
          ? uiCopy.loader.readyStatus
          : `${uiCopy.loader.loadingStatusPrefix}${siteConfig.name}${uiCopy.loader.loadingStatusSuffix}`}
      </p>

      <div ref={stageWrapRef} className="relative z-10 flex w-full max-w-[460px] flex-col items-center">
        <span className="ag-badge-cyan mb-2 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]">
          <span aria-hidden="true" className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4DA8DA]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B61]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFC247]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#2ECF9B]" />
          </span>
          <span>AI GEEKS CHENNAI · DIGITAL EXPLORER</span>
        </span>

        {playIntro ? (
          <MascotStage
            mode="intro"
            activeClip={ctaReady ? "Wave" : "IntroReveal"}
            className="w-full"
          />
        ) : (
          <div className="my-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#80D8FF]/30 bg-[#091B32]/80 shadow-[0_0_32px_rgba(128,216,255,0.35)]">
            <div className="h-6 w-6 animate-pulse rounded-full bg-[#80D8FF]" />
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] z-10 flex flex-col items-center gap-3 px-4">
        {showLitePrompt && (
          <div
            ref={promptRef}
            role="group"
            aria-label={uiCopy.loader.litePromptBody}
            style={{ visibility: "hidden" }}
            className="flex w-fit max-w-[min(88vw,340px)] flex-col items-center gap-2 rounded-2xl border border-[#80D8FF]/25 bg-[#091B32]/95 px-4 py-3 text-center backdrop-blur-md"
          >
            <p className="text-sm text-[#C4EEFF]/90">{uiCopy.loader.litePromptBody}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <button
                type="button"
                onClick={handleSwitchToLite}
                className="font-sans text-xs font-semibold uppercase tracking-wider text-[#80D8FF] underline-offset-4 hover:underline"
              >
                {uiCopy.loader.litePromptAcceptLabel}
              </button>
              <button
                type="button"
                onClick={dismissPrompt}
                className="font-sans text-xs font-medium uppercase tracking-wider text-[#C4EEFF]/65 underline-offset-4 hover:underline"
              >
                {uiCopy.loader.litePromptDismissLabel}
              </button>
            </div>
          </div>
        )}
      </div>

      <button
        ref={ctaRef}
        type="button"
        onClick={handleEnter}
        style={{ visibility: "hidden" }}
        className="ag-btn-primary relative z-10 rounded-full px-7 py-3 text-base font-bold tracking-tight text-[#020813] disabled:opacity-40 sm:text-lg"
        disabled={entered}
      >
        <RollingText>{uiCopy.loader.enterCtaLabel}</RollingText>
      </button>

      <button
        ref={liteLinkRef}
        type="button"
        onClick={handleSwitchToLite}
        style={{ visibility: "hidden" }}
        className="relative z-10 mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#80D8FF]/85 underline-offset-4 hover:text-[#C4EEFF] hover:underline"
        disabled={entered}
      >
        {uiCopy.loader.switchToLiteLabel}
      </button>
    </div>,
    document.body,
  );
}
