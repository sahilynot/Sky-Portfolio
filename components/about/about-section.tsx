import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About me</p>
        <SectionTitle id="about-title" lines={[{ text: "A life behind" }, { text: "the ", accent: "keyboard." }]} />
        <div className="about-story">
          <AboutStatement text="I’m Sahil, a full stack developer building products with React, Next.js and Supabase. I like the part where the thing actually ships, and the part before it where the hard problem gets solved." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
