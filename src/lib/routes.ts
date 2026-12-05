export type SiteRoute = {
  href: string;
  label: string;
  description: string;
  inNav: boolean;
  noIndex?: boolean;
};

export const AGENDA_READY = process.env.AGENDA_READY !== "false";

export const siteRoutes: SiteRoute[] = [
  { href: "/", label: "Home", description: "AI Geeks Chennai flagship summit, 3D hero, showcase, and live community.", inNav: true },
  { href: "/live", label: "Live", description: "Live track occupancy and current sessions.", inNav: true },
  ...(AGENDA_READY
    ? [
        { href: "/agenda", label: "Agenda", description: "The full multi-track conference schedule.", inNav: true },
        { href: "/speakers", label: "Speakers", description: "Featured builders, speakers, and session lineup.", inNav: true },
        {
          href: "/my-agenda",
          label: "My agenda",
          description: "Sessions you've saved for AI Geeks Chennai.",
          inNav: false,
          noIndex: true,
        },
      ]
    : []),
  { href: "/events", label: "Events", description: "Upcoming meetups, hackathons, and Luma calendar sync.", inNav: true },
  { href: "/hackathon-showcase", label: "Hackathons", description: "Problem statements, teams, live selection analytics, and certificates.", inNav: true },
  { href: "/forum", label: "Forum", description: "AI Builder technical discussions and architecture threads.", inNav: false },
  { href: "/tickets", label: "Tickets", description: "Reserve passes and explore flagship & satellite events.", inNav: true },
  { href: "/memories", label: "Memories", description: "Community visual archive and hallway retrospective.", inNav: true },
  { href: "/games", label: "Games", description: "Tech mini-games (jigsaw, crossword, memory, typing) and leaderboards.", inNav: true },
  { href: "/team-portal", label: "Team Portal", description: "Problem statement selection and sprint submission console.", inNav: false },
  { href: "/team", label: "Team", description: "Core team leads, organizers, and RBAC directory.", inNav: false },
  { href: "/contact", label: "Contact", description: "Reach the AI Geeks Chennai chapter directly.", inNav: false },
  { href: "/profile", label: "Profile", description: "Your account, pass details, and saved sessions.", inNav: false, noIndex: true },
];

export const navRoutes: SiteRoute[] = siteRoutes.filter((r) => r.inNav);

export const unlistedPublicRoutes: readonly Pick<SiteRoute, "href" | "label" | "description">[] = [
  { href: "/tickets/select", label: "Get passes", description: "Interactive pass picker and registration." },
  { href: "/partner", label: "Partner", description: "Community partnership with AI Geeks Chennai." },
  { href: "/creators", label: "Creators", description: "Creator program for technical educators and storytellers." },
  { href: "/sponsor", label: "Sponsor", description: "Venue & track sponsorship packages." },
  { href: "/about", label: "About", description: "About AI Geeks Chennai & engineering culture." },
  { href: "/join", label: "Join", description: "Join Discord, WhatsApp, and developer channels." },
  { href: "/past-speakers", label: "Past Speakers", description: "Past speakers archive and session directory." },
  { href: "/gallery", label: "Gallery", description: "Community gallery slider & moments." },
  { href: "/platforms", label: "Platforms", description: "Developer ecosystems & chapter platforms." },
];

export const retiredRoutes: Record<string, { reason: string; goto: string }> = {};
