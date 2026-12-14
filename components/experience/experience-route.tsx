import type { CSSProperties } from "react";
import { experience } from "../../content/portfolio";
import { experiencePath, experiencePathSize, experienceWaypoints } from "./experience-path";
import { SectionTitle } from "../shared/section-title";

const { width, height } = experiencePathSize;
const route = experiencePath(width, height);

const skillIcons = {
  TypeScript: { color: "#2268ad", art: <text x="2" y="17" fill="currentColor" stroke="none" fontSize="16" fontWeight="800" letterSpacing="-1">TS</text> },
  React: { color: "#087d9a", art: <><ellipse cx="12" cy="12" rx="10.5" ry="4.1" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></> },
  "Next.js": { color: "#172330", art: <><circle cx="12" cy="12" r="9.5" /><path d="M8 16V8l9 11m-2-6V8" /></> },
  Python: { color: "#296b99", art: <><path fill="currentColor" stroke="none" d="M12 2c-3.8 0-4.8 1-4.8 3.3v2.1h5v1H5.1C3 8.4 2 10 2 12.1s1 3.6 3.2 3.6h1.6v-2.4c0-1.8 1.4-3.1 3.3-3.1h4.3c1.6 0 2.5-.9 2.5-2.5V5.3C16.9 3 15.8 2 12 2Zm-2.4 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" /><path fill="#c68b13" stroke="none" d="M12 22c3.8 0 4.8-1 4.8-3.3v-2.1h-5v-1h7.1c2.1 0 3.1-1.6 3.1-3.7s-1-3.6-3.2-3.6h-1.6v2.4c0 1.8-1.4 3.1-3.3 3.1H9.6c-1.6 0-2.5.9-2.5 2.5v2.4C7.1 21 8.2 22 12 22Zm2.4-2.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" /></> },
  FastAPI: { color: "#087e72", art: <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="m13.3 5.5-5 7h3.5l-1 6 5-8h-3.5z" fill="white" stroke="none" /></> },
  PostgreSQL: { color: "#31678d", art: <><ellipse cx="12" cy="5.5" rx="7" ry="3" /><path d="M5 5.5v13c0 4 14 4 14 0v-13M5 12c0 4 14 4 14 0" /></> },
  RAG: { color: "#64508a", art: <path d="m3 7 9-4 9 4-9 4-9-4zm0 5 9 4 9-4m-18 5 9 4 9-4" /> },
  Supabase: { color: "#2f9e6f", art: <><path d="M13.2 2.5 5 13.4h5.4l-.7 8.1L18 10.6h-5.4z" /></> },
  Razorpay: { color: "#2b5f9e", art: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M8 15V9h3a2.5 2.5 0 0 1 0 5H8m3 0 3 1" /></> },
  AI: { color: "#6b4bb0", art: <path d="M12 3v4m0 10v4M3 12h4m10 0h4M6.3 6.3l2.8 2.8m5.8 5.8 2.8 2.8m0-11.4-2.8 2.8m-5.8 5.8-2.8 2.8" /> },
};

// The resume is the source of truth for these entries: roles carry the two
// bullets it prints, education carries its one line.
type Entry = {
  period: string;
  title: string;
  place: string;
  location?: string;
  detail?: string;
  bullets?: readonly string[];
  skills: readonly (keyof typeof skillIcons)[];
};

const stops: readonly Entry[] = experience;

export function ExperienceRoute() {
  return (
    <section className="experience wrap" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Work &amp; study</p>
        <SectionTitle id="experience-title" lines={[{ text: "Experience", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="experience-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="experience-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#experience-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#fffdf3" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {stops.map(({ period, title, place, location, detail, bullets, skills }, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={place}
              style={{ "--stop-offset": 1 - experienceWaypoints[index].x / width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{period}</p>
                <h3 aria-label={title}>
                  {title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">
                  {place}
                  {location ? ` · ${location}` : null}
                </p>
                {bullets && bullets.length > 0 ? (
                  <ul className="experience-detail experience-bullets">
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="experience-detail">{detail}</p>
                )}
                <ul className="experience-skills" aria-label="Skills">
                  {skills.map((name, skillIndex) => (
                    <li key={name} style={{ "--skill-index": skillIndex } as CSSProperties}>
                      <span className="experience-skill">
                        <svg style={{ color: skillIcons[name].color }} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          {skillIcons[name].art}
                        </svg>
                        <span>{name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
