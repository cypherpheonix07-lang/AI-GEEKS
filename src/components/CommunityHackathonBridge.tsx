"use client";

import Link from "next/link";
import { GlowButton } from "@/components/GlowButton";
import { Eyebrow } from "@/components/Eyebrow";
import { LUMA_EVENTS, HACKATHON_PROJECTS, COMMUNITY_STATS } from "@/data/communityData";

export function CommunityHackathonBridge() {
  const featuredEvents = LUMA_EVENTS.slice(0, 3);
  const flagshipHackathon = HACKATHON_PROJECTS[0];

  return (
    <section
      id="community-platform"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-8"
      aria-labelledby="community-platform-heading"
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow dotColor="blue">Live Community Platform</Eyebrow>
            <h2
              id="community-platform-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-paper sm:text-5xl"
            >
              Hackathons, Meetups &amp; Builder Portal
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/70 sm:text-base">
              Seamless integration between the flagship AI Geeks Chennai summit experience and our active
              problem-statement hackathon workflow, Team Portal, Luma calendar, and AI Builder Forum.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <GlowButton href="/hackathon-showcase" size="md">
              Hackathon Showcase →
            </GlowButton>
            <GlowButton href="/team-portal" size="md">
              Team Portal →
            </GlowButton>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COMMUNITY_STATS.slice(0, 4).map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#051020]/85 p-4 shadow-[inset_0_1px_0_rgba(196,238,255,0.12)]"
            >
              <div className="text-2xl font-bold tracking-tight text-blue-pastel sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-paper/60">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Active buildathon + Luma calendar events */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl bg-[#051020]/85 p-6 shadow-[inset_0_1px_0_rgba(196,238,255,0.12)] lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue/30 bg-blue/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-blue-pastel">
                Featured Build Sprint
              </span>
              <h3 className="mt-4 text-xl font-semibold text-paper">
                {flagshipHackathon?.projectName ?? "AI Geeks Chennai Buildathon 2026"}
              </h3>
              <p className="mt-2 text-sm text-paper/70">
                {flagshipHackathon?.tagline ??
                  "Real-time problem statement slot locks, mentor review queues, and certificate verification."}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/admin/hackathons"
                className="rounded-full border border-paper/20 px-4 py-2 text-xs font-medium text-paper/85 transition hover:border-paper/45 hover:text-paper"
              >
                Admin Console
              </Link>
              <Link
                href="/forum"
                className="rounded-full border border-paper/20 px-4 py-2 text-xs font-medium text-paper/85 transition hover:border-paper/45 hover:text-paper"
              >
                Builder Forum
              </Link>
              <Link
                href="/team"
                className="rounded-full border border-paper/20 px-4 py-2 text-xs font-medium text-paper/85 transition hover:border-paper/45 hover:text-paper"
              >
                Core Team
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {featuredEvents.map((ev) => (
              <Link
                key={ev.id}
                href="/events"
                className="group flex flex-col justify-between rounded-2xl bg-[#051020]/85 p-4 shadow-[inset_0_1px_0_rgba(196,238,255,0.12)] transition hover:bg-[#091B32]"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-paper/55">
                    {ev.date}
                  </span>
                  <h4 className="mt-2 text-sm font-semibold text-paper group-hover:text-blue-pastel">
                    {ev.title}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs text-paper/65">
                    {ev.track} · {ev.venue}
                  </p>
                </div>
                <span className="mt-4 text-xs font-medium text-paper/80 group-hover:text-paper">
                  View event →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
