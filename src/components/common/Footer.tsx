import { Link } from "react-router-dom";
import { DEVELOPER_NAME, SITE_NAME, SOCIAL_LINKS } from "../../constants/config";

const SOCIAL_ICONS: Record<keyof typeof SOCIAL_LINKS, string> = {
  instagram: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2 .25 2.4.42.6.24 1.05.53 1.5.98.45.45.74.9.98 1.5.17.4.36 1.2.42 2.4.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 2-.42 2.4-.24.6-.53 1.05-.98 1.5-.45.45-.9.74-1.5.98-.4.17-1.2.36-2.4.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2-.25-2.4-.42-.6-.24-1.05-.53-1.5-.98-.45-.45-.74-.9-.98-1.5-.17-.4-.36-1.2-.42-2.4C2.21 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-2 .42-2.4.24-.6.53-1.05.98-1.5.45-.45.9-.74 1.5-.98.4-.17 1.2-.36 2.4-.42C8.4 2.21 8.8 2.2 12 2.2zm0 1.8c-3.14 0-3.5 0-4.75.07-.97.04-1.5.2-1.85.34-.46.18-.8.4-1.15.75-.35.35-.57.69-.75 1.15-.14.35-.3.88-.34 1.85C3.1 8.5 3.1 8.86 3.1 12s0 3.5.07 4.75c.04.97.2 1.5.34 1.85.18.46.4.8.75 1.15.35.35.69.57 1.15.75.35.14.88.3 1.85.34 1.25.06 1.61.07 4.75.07s3.5 0 4.75-.07c.97-.04 1.5-.2 1.85-.34.46-.18.8-.4 1.15-.75.35-.35.57-.69.75-1.15.14-.35.3-.88.34-1.85.06-1.25.07-1.61.07-4.75s0-3.5-.07-4.75c-.04-.97-.2-1.5-.34-1.85-.18-.46-.4-.8-.75-1.15-.35-.35-.69-.57-1.15-.75-.35-.14-.88-.3-1.85-.34C15.5 4 15.14 4 12 4zm0 3.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2zm0 1.8a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zm5.85-2a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0z",
  tiktok:
    "M16.6 2h-3.2v13.2a3 3 0 1 1-2.12-2.87V9.1a6.2 6.2 0 1 0 5.32 6.14V8.8a7.9 7.9 0 0 0 4.6 1.47V7.05a4.8 4.8 0 0 1-4.6-3.6V2z",
  facebook:
    "M13.5 21.9v-8.4h2.8l.4-3.3h-3.2V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.34v2.42H7.3v3.3h2.85v8.4h3.35z",
};

export function Footer() {
  const activeSocials = (Object.keys(SOCIAL_LINKS) as (keyof typeof SOCIAL_LINKS)[]).filter(
    (key) => SOCIAL_LINKS[key]
  );

  return (
    <footer className="bg-dark py-10 text-white">
      <div className="container mx-auto flex flex-col items-center gap-4 px-4 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-lg font-bold">{SITE_NAME}</p>
          <p className="text-sm text-white/60">Powered by {DEVELOPER_NAME}</p>
        </div>

        <div className="flex items-center gap-6 text-sm text-white/80">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <Link to="/properties" className="hover:text-white">
            Properties
          </Link>
        </div>

        {activeSocials.length > 0 && (
          <div className="flex items-center gap-4">
            {activeSocials.map((key) => (
              <a
                key={key}
                href={SOCIAL_LINKS[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={key}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d={SOCIAL_ICONS[key]} />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-white/40">
        &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </p>
    </footer>
  );
}
