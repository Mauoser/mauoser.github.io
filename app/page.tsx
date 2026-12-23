import { CaseStudyCards, ContactRow, ProjectList } from "@/components/Blocks";
import { ArrowUpRight, WithArrow } from "@/components/Icons";
import { Page } from "@/components/SiteChrome";
import { pageMeta } from "@/content/meta";
import { gameTimeTokyo, neetter, proof, site } from "@/content/site";
import { newTab } from "@/components/newTab";

export const metadata = pageMeta({ description: site.description, path: "/" });

/** Game Time Tokyo's events, from its Meetup album. */
const GTT_PHOTOS = [
  {
    src: "/images/gtt/game-night-group.webp",
    alt: "Game Time Tokyo members smiling for a group selfie, each holding up a Nintendo Switch, at a game night on July 19, 2025.",
  },
  {
    src: "/images/gtt/lan-party-room.webp",
    alt: "A Game Time Tokyo LAN party: monitors and Switch consoles along two tables, players seated behind them, and a bracket of game cards on the whiteboard.",
  },
  {
    src: "/images/gtt/playing-together.webp",
    alt: "Four players side by side on folding chairs, controllers and an arcade stick in hand, laughing at the screen.",
  },
] as const;

export default function Home() {
  return (
    <Page current="home">
      <div className="wrap">
        <section className="profile" aria-labelledby="hero-title">
          <img
            className="profile-portrait"
            src="/images/rei.webp"
            alt="Rei Zhang, smiling, outdoors in a navy jacket."
            width={480}
            height={480}
            fetchPriority="high"
          />
          <p className="profile-name">{site.name}</p>
          <p className="profile-role label">{site.title}</p>
          <h1 id="hero-title" className="display">
            <span className="line">{site.headlineLines[0]}</span>{" "}
            <span className="line">{site.headlineLines[1]}</span>
          </h1>
          <p className="lede">
            <a href={neetter.url} {...newTab}>
              Neetter
            </a>{" "}
            is a social network for gamers, live on the web, the App Store and Google Play. I run
            its research, decide what it builds, and build it: the web app, the iOS and Android
            apps, and the API behind them.
          </p>
          <p className="location">{site.location}</p>
          <ContactRow />
        </section>

        <section className="section" id="case-studies" aria-labelledby="studies-title">
          <div className="section-head">
            <h2 id="studies-title" className="h2">
              Case studies
            </h2>
            <p>
              Product and engineering decisions from shipped work, plus a full UX design and
              research case study.
            </p>
          </div>
          <CaseStudyCards />
        </section>
      </div>

      <nav className="ways" aria-label="Read it for your role">
        <div className="wrap ways-grid">
          <a className="way" href="/product/">
            <span className="way-title">
              <WithArrow text="Read it as a product manager" />
            </span>
            <p>How I find the problem, make the call, and check that it worked.</p>
          </a>
          <a className="way" href="/engineering/">
            <span className="way-title">
              <WithArrow text="Read it as an engineer" />
            </span>
            <p>How the systems are built, what they trade off, and how fast they run.</p>
          </a>
        </div>
      </nav>

      <div className="wrap">
        <section aria-labelledby="proof-title">
          <h2 id="proof-title" className="visually-hidden">
            In numbers
          </h2>
          <ul className="proof">
            {proof.map((p) => (
              <li key={p.figure}>
                <span className="proof-figure">{p.figure}</span>
                <span className="proof-label">{p.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <div className="section-head">
            <h2 id="projects-title" className="h2">
              Projects
            </h2>
          </div>
          <ProjectList />
        </section>

        <section className="section" id="game-time-tokyo" aria-labelledby="gtt-title">
          <div className="section-head">
            <h2 id="gtt-title" className="h2">
              {gameTimeTokyo.name}
            </h2>
            <p>
              Before Neetter, I co-founded Game Time Tokyo, a gaming meetup built around video game
              LAN parties. {gameTimeTokyo.result} Hosting it taught me that one game in common is
              enough to get strangers talking, which is what Neetter is built on.
            </p>
          </div>
          <ul className="gallery">
            {GTT_PHOTOS.map((photo) => (
              <li key={photo.src} className="project-shot">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
          <p className="meta">
            {gameTimeTokyo.role} · {gameTimeTokyo.place} · {gameTimeTokyo.dates}
          </p>
          <p className="inline-links">
            <a className="text-link" href={gameTimeTokyo.url} {...newTab}>
              Game Time Tokyo on Meetup
              <ArrowUpRight />
            </a>
          </p>
        </section>
      </div>
    </Page>
  );
}
