/** Case studies in portfolio order. The course UX study has its own format. */
export interface CaseStudy {
  slug: string;
  href: string;
  title: string;
  /** One line for the home page's card. */
  summary: string;
  /** What a product reader gets from it, for /product/. */
  product: string;
  /** The engineering half, when the study covers shipped systems. */
  engineering?: string;
  /** Short labels for what the case covers. */
  covers: readonly string[];
  /** The picture on the home page's card, taken from the study's own page. */
  image: { src: string; width: number; height: number; alt: string };
}

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "club-events",
    href: "/work/club-events/",
    title: "Club events",
    summary:
      "Events for people who host play: RSVPs, capacity and a waitlist, host approval, repeating schedules, calendar files and reminders.",
    product:
      "Who sees a host’s address, who gets the last place, and why paying for Pro can’t buy an event more reach.",
    engineering:
      "Serializable transactions, so ten people racing for three places leave three going and seven waiting, and reminders that go out once across retries and deploys.",
    covers: ["RSVPs", "Waitlists", "Approval", "Repeating events", ".ics", "Reminders"],
    image: {
      src: "/images/club-events-diagram.webp",
      width: 2000,
      height: 1098,
      alt: "The study's diagram of where a press of Going lands: one serializable transaction that refuses, makes a request, takes a place, or joins the waitlist.",
    },
  },
  {
    slug: "bring-your-games",
    href: "/work/bring-your-games/",
    title: "Bring your games",
    summary:
      "Linking Steam, Xbox and RetroAchievements, so a new profile starts full instead of empty.",
    product:
      "Beating the cold start with the player’s own library, an import that never overwrites a choice, and a match-rate gate before launch.",
    engineering:
      "Account links a forwarded sign-in link can’t hijack, a daily sync on a shared API budget, and matching titles to the IGDB catalogue by store ids.",
    covers: ["Account linking", "Library sync", "Catalogue matching"],
    image: {
      src: "/images/home-your-games.webp",
      width: 600,
      height: 900,
      alt: "Neetter's Home on iPhone, with a Playing now row and a backlog row under Your games.",
    },
  },
  {
    slug: "usability-study",
    href: "/work/usability-study/",
    title: "From a usability study to fixes",
    summary:
      "Five moderated task sessions and two interviews, what they found, and the fixes that shipped. Plus the query change behind a faster game feed.",
    product:
      "Five sessions and two interviews, findings checked against the product, and four fixes on the web within two days.",
    engineering:
      "Postgres was building every post’s card before filtering. Reading ids first took a busy game’s feed from 410–700 ms to a 167 ms median.",
    covers: ["Research", "Prioritization", "Query performance"],
    image: {
      src: "/images/log-window.webp",
      width: 600,
      height: 836,
      alt: "Neetter's Add to my games window on iPhone for Ghost of Yotei, with Completed selected.",
    },
  },
  {
    slug: "neetter-ux-case-study",
    href: "/work/neetter-ux-case-study/",
    title: "Neetter UX case study",
    summary:
      "A semester of UX research, AI-assisted prototyping, moderated testing and redesign, from initial observations to a verified final prototype.",
    product:
      "Five early task sessions, two interviews, four final usability sessions, and the design decisions behind clearer game tracking, reviews and private messages.",
    covers: ["UX research", "Prototyping", "Usability testing", "AI-assisted design"],
    image: {
      src: "/images/neetter-ux/refined-home.webp",
      width: 1440,
      height: 726,
      alt: "The refined desktop Neetter prototype, with a Following feed, labeled navigation, and an active game record.",
    },
  },
];
