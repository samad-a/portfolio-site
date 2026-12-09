import { education } from "@/lib/content";
import { AvatarWardrobe } from "./avatar-wardrobe";

const stats = [
  ["class", "CS student"],
  ["level", "4th year"],
  ["base", "Edinburgh"],
  ["status", "open to work"],
] as const;

// "2023-09" to "2023".
const year = (month: string) => month.slice(0, 4);

// The avatar, which visitors can dress up, with an RPG-style stats box, shown beside the intro.
// The box opens to show education, so it takes no room until someone asks.
export function PlayerCard() {
  return (
    <div className="grid grid-cols-[auto_auto] items-end justify-start gap-2.5 md:grid-cols-1 md:justify-items-center">
      <AvatarWardrobe />
      {/* Kept compact, as on phones it sits under the avatar's speech bubble. */}
      <div className="relative max-w-62 bg-ink px-3.5 py-2.5 font-label text-xs tracking-wide text-paper">
        <dl
          aria-label="Player stats"
          className="grid grid-cols-[auto_auto] gap-x-3.5 gap-y-0.5 sm:gap-y-1"
        >
          {stats.map(([name, value]) => (
            <div key={name} className="contents">
              <dt>{name}</dt>
              <dd className="text-gold">{value}</dd>
            </div>
          ))}
        </dl>
        <details className="group mt-1.5 sm:mt-2">
          {/*
            Drawn as a menu option, with a gold frame, a cursor and a "view"
            prompt, so it doesn't read as one more stat. Hovering or opening
            it fills it in, like a selected item in a game menu.
          */}
          <summary className="group/option -mx-1.5 flex cursor-pointer list-none items-center justify-between gap-3 border border-gold/70 px-1.5 py-0.5 group-open:bg-gold group-open:text-ink hover:bg-gold hover:text-ink focus-visible:outline-offset-2 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="animate-blink text-gold group-open:text-ink group-hover/option:text-ink motion-reduce:animate-none"
              >
                ▶
              </span>
              <span>education</span>
            </span>
            <span
              aria-hidden="true"
              className="text-gold group-open:text-ink group-hover/option:text-ink"
            >
              <span className="group-open:hidden">view</span>
              <span className="hidden group-open:inline">close</span>
            </span>
          </summary>
          {/*
            It drops down over the page rather than growing the box, which
            would push the intro (on wide screens) or the avatar (on phones)
            out of place.
          */}
          <ul
            role="list"
            className="absolute top-full right-0 z-20 grid w-72 gap-3 bg-ink px-3.5 pb-3 leading-snug sm:w-80"
          >
            {education.map((entry) => (
              <li key={entry.id}>
                <span className="block text-gold">{entry.qualification}</span>
                <span className="block">
                  {entry.org}, {year(entry.start)}–{year(entry.end)}
                </span>
                {entry.notes.length > 0 && (
                  <ul role="list" className="mt-1 grid gap-0.5 text-paper/80">
                    {entry.notes.map((note) => (
                      <li key={note}>
                        <span aria-hidden="true">· </span>
                        {note}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
