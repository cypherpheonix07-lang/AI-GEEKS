import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { HamburgerMenu } from "@/components/HamburgerMenu";
import { HeaderTitleProvider } from "@/components/HeaderTitleContext";
import { Footer } from "@/components/Footer";
import { SiteJsonLd } from "@/components/SiteJsonLd";
import { BootPreloaderRelease } from "@/components/motion/BootPreloaderRelease";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollCueController } from "@/components/motion/ScrollCue";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { FavoritesProvider } from "@/components/favorites/FavoritesProvider";
import { HallAvailability } from "@/components/halls/HallAvailability";
import { PushPrompt } from "@/components/push/PushPrompt";
import { CtaTracker } from "@/components/CtaTracker";
import { CrosswordPreloader } from "@/components/CrosswordPreloader";
import { InternalAccessProvider } from "@/components/providers/InternalAccessProvider";
import CommandPalette from "@/components/layout/CommandPalette";
import { siteConfig, uiCopy } from "@/site.config";
import { siteDescription } from "@/lib/seo";
import "./globals.css";

const AI_GEEKS_FONTS_CSS =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s · ${siteConfig.shortName}` },
  description: siteDescription,
  openGraph: {
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: siteConfig.shortName },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020813",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-ink text-paper" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          {uiCopy.common.skipToContent}
        </a>
        <noscript>
          <style>{`#boot-preloader{display:none!important}`}</style>
        </noscript>
        <SiteJsonLd />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={AI_GEEKS_FONTS_CSS} />
        <style
          dangerouslySetInnerHTML={{
            __html: `#boot-preloader{position:fixed;inset:0;z-index:995;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.25rem;background:radial-gradient(circle at 50% 42%,#091B32 0%,#051020 45%,#020813 100%);contain:layout paint}#boot-preloader .boot-orb{position:relative;width:88px;height:88px;display:flex;align-items:center;justify-content:center}#boot-preloader .boot-ring{position:absolute;inset:0;border-radius:9999px;border:2px solid rgba(128,216,255,.22);border-top-color:#80D8FF;border-right-color:#4DA8DA;animation:boot-spin 1.15s linear infinite}#boot-preloader .boot-core{width:28px;height:28px;border-radius:9999px;background:radial-gradient(circle,#C4EEFF 0%,#80D8FF 45%,#2B6CB0 100%);box-shadow:0 0 26px rgba(128,216,255,.75);animation:boot-pulse 1.6s ease-in-out infinite}#boot-preloader .boot-label{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.7rem;letter-spacing:.24em;text-transform:uppercase;color:#C4EEFF;opacity:.85}@keyframes boot-spin{to{transform:rotate(360deg)}}@keyframes boot-pulse{0%,100%{transform:scale(.92);opacity:.85}50%{transform:scale(1.08);opacity:1}}#boot-lite-prompt{position:absolute;left:50%;bottom:max(3.75rem,calc(env(safe-area-inset-bottom,0px) + 2.5rem));transform:translateX(-50%);display:none;flex-direction:column;align-items:center;gap:.5rem;width:min(88vw,340px);padding:.75rem 1rem;border:1px solid rgba(128,216,255,.25);border-radius:1rem;background:#091B32;text-align:center}#boot-lite-prompt .msg{margin:0;font-family:"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif;font-size:.875rem;line-height:1.35;color:rgba(196,238,255,.9)}#boot-lite-prompt .row{display:flex;gap:1rem}#boot-lite-prompt button{background:none;border:0;padding:0;font-family:"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif;font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:#80D8FF;cursor:pointer}#boot-lite-prompt button.dismiss{font-weight:500;color:rgba(196,238,255,.65)}html.boot-lite-prompt-open #boot-lite-prompt{display:flex}html.no-boot #boot-preloader,html.boot-done #boot-preloader{display:none}@media(prefers-reduced-motion:reduce){#boot-preloader{display:none}}`,
          }}
        />
        <Script id="intro-bridge" strategy="beforeInteractive">
          {`(function(){try{var ua=navigator.userAgent;var bot=/Googlebot|Google-InspectionTool|AdsBot-Google|Storebot-Google|GoogleOther|bingbot|BingPreview|DuckDuckBot|Slurp|YandexBot|facebookexternalhit|Twitterbot|LinkedInBot|Applebot|Chrome-Lighthouse|GPTBot|ClaudeBot|Bytespider|CCBot/i.test(ua);var p=new URLSearchParams(location.search).get('lite');var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;var s=localStorage.getItem('devfest-lite');var lite=p==='1'||(p!=='0'&&(s==='1'||(s!=='0'&&reduce)));var home=location.pathname==='/'||location.pathname==='';if(bot||reduce||lite||!home){document.documentElement.classList.add('no-boot');}if(lite){document.documentElement.classList.add('lite');}}catch(e){}})();`}
        </Script>
        <div id="boot-preloader">
          <div className="boot-orb" aria-hidden="true">
            <div className="boot-ring" />
            <div className="boot-core" />
          </div>
          <span className="boot-label" aria-hidden="true">
            AI GEEKS · DIGITAL EXPLORER
          </span>
          <div id="boot-lite-prompt">
            <p className="msg">{uiCopy.loader.litePromptBody}</p>
            <div className="row">
              <button type="button" id="boot-lite-accept">
                {uiCopy.loader.litePromptAcceptLabel}
              </button>
              <button type="button" id="boot-lite-dismiss" className="dismiss">
                {uiCopy.loader.litePromptDismissLabel}
              </button>
            </div>
          </div>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement;if(r.classList.contains('no-boot'))return;var dismissed=0;try{dismissed=sessionStorage.getItem('devfest-lite-prompt-dismissed')==='1'}catch(e){}var t=setTimeout(function(){if(!dismissed&&!r.classList.contains('boot-done')&&!r.classList.contains('no-boot'))r.classList.add('boot-lite-prompt-open')},4000);var a=document.getElementById('boot-lite-accept');if(a)a.addEventListener('click',function(){try{localStorage.setItem('devfest-lite','1')}catch(e){}var u=new URL(location.href);u.searchParams.set('lite','1');location.href=u.href});var d=document.getElementById('boot-lite-dismiss');if(d)d.addEventListener('click',function(){clearTimeout(t);r.classList.remove('boot-lite-prompt-open');try{sessionStorage.setItem('devfest-lite-prompt-dismissed','1')}catch(e){}});})();`,
          }}
        />
        <BootPreloaderRelease />
        <HallAvailability />
        <InternalAccessProvider>
          <AuthProvider>
            <PushPrompt />
            <FavoritesProvider>
              <HeaderTitleProvider>
                <MotionProvider>
                  <CtaTracker />
                  <CrosswordPreloader />
                  <Header />
                  <HamburgerMenu />
                  <main id="main" className="flex-1">
                    {children}
                  </main>
                  <CommandPalette />
                  <Footer />
                  <ScrollCueController />
                  <ScrollProgress />
                </MotionProvider>
              </HeaderTitleProvider>
            </FavoritesProvider>
          </AuthProvider>
        </InternalAccessProvider>
      </body>
    </html>
  );
}
