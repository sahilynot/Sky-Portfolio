import { Icon } from "../shared/icon";
import { HeroCharacter } from "./hero-character";
import { HeroTitle } from "./hero-title";

export function HeroSection() {
  return (
    <div className="hero-shell" id="top" tabIndex={-1}>
      <div className="hero-sky" aria-hidden="true">
        <div className="sky-clouds hero-clouds">
          <span /><span /><span /><span />
        </div>
      </div>
      <section className="hero wrap" aria-labelledby="hero-title">
        <HeroTitle />
        <HeroCharacter />
        <div className="hero-end">
          <div className="hero-identity">
            <p><Icon name="code" /> Full Stack Developer</p>
            <p className="hero-availability">
              I’m in my final year of CSE (AI &amp; ML) at Heritage Institute of Technology,
              Kolkata, and I’m looking for SDE and full-stack roles from 2027.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
