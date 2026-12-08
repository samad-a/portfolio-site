import { Sprite } from "@/components/sprite";
import { NewTabNote } from "@/components/ui/new-tab-note";
import { PixelButton } from "@/components/ui/pixel-button";
import { PixelPanel } from "@/components/ui/pixel-panel";
import { contact } from "@/lib/contact";
import { newTab } from "@/lib/links";
import { items } from "@/lib/sprites/items";
import { PlayerCard } from "./player-card";

type HeroProps = {
  // Leave out to hide the CV button, for example until a CV is uploaded.
  cvHref?: string;
};

// The same profiles as the contact section, so phone visitors needn't scroll
// to the bottom of the page to find them.
const profiles = [
  { label: "GitHub", href: contact.github, sprite: items.github },
  { label: "LinkedIn", href: contact.linkedin, sprite: items.linkedin },
];

export function Hero({ cvHref }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-page items-center gap-10 px-4 pt-12 pb-6 md:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div>
        <h1
          id="hero-heading"
          className="text-[clamp(48px,9vw,84px)] leading-[1.1] font-bold"
        >
          hi there!
        </h1>
        <p className="mt-4.5 max-w-[34ch] text-[19px] sm:text-[22px]">
          I&apos;m Samad, a 4th year computer science student at the University
          of Edinburgh. I enjoy building unique and accessible user interfaces.
          Below you can find where I&apos;ve worked and what I&apos;ve made.
        </p>
        <div className="mt-6.5 flex flex-wrap items-center gap-4.5">
          {cvHref && (
            <PixelButton href={cvHref} download="Samad-Ali-CV.pdf">
              <span aria-hidden="true">▼</span> save file (CV)
            </PixelButton>
          )}
          {/* One group, so the two wrap onto a new line together on phones. */}
          <div className="flex gap-3">
            {profiles.map(({ label, href, sprite }) => (
              <PixelPanel
                key={label}
                as="a"
                href={href}
                {...newTab}
                outerClassName="transition-transform duration-100 ease-[steps(2)] hover:-translate-x-[3px] hover:-translate-y-[3px] has-focus-visible:-translate-x-[3px] has-focus-visible:-translate-y-[3px] motion-reduce:transition-none"
                className="flex items-center gap-1.5 px-3 py-2.5 font-label text-[13px] no-underline focus-visible:outline-offset-[-7px] focus-visible:outline-ink"
              >
                <Sprite grid={sprite} className="h-7 w-auto" />
                <span className="sr-only">{label}</span>
                <NewTabNote />
              </PixelPanel>
            ))}
          </div>
          <a
            href="#experience"
            className="animate-blink font-label text-sm tracking-wider text-on-sky no-underline motion-reduce:animate-none"
          >
            press start <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <PlayerCard />
    </section>
  );
}
