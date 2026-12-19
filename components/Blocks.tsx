import { caseStudies } from "@/content/caseStudies";
import { roles, schools } from "@/content/experience";
import { neetter, roomalize, site } from "@/content/site";

import { ArrowRight, ArrowUpRight, WithArrow } from "./Icons";
import { newTab } from "./newTab";

/** Resume, LinkedIn, Email, GitHub: the same four everywhere, as one row of
 *  buttons. Resume is the solid one. */
export function ContactRow() {
  return (
    <ul className="cells" aria-label="Contact and links">
      <li>
        <a className="cell cell--solid" href="/cv/">
          Resume
          <ArrowRight />
        </a>
      </li>
      <li>
        <a className="cell" href={site.linkedin} {...newTab}>
          LinkedIn
          <ArrowUpRight />
        </a>
      </li>
      <li>
        <a className="cell" href={`mailto:${site.email}`}>
          Email
        </a>
      </li>
      <li>
        <a className="cell" href={site.github} {...newTab}>
          GitHub
          <ArrowUpRight />
        </a>
      </li>
    </ul>
  );
}

const two = (i: number) => String(i + 1).padStart(2, "0");

/** The case studies as cards, each with a picture from its study. The
 *  first, club events, also says what each half covers. Each card is one link. */
export function CaseStudyCards() {
  return (
    <ol className="work-cards">
      {caseStudies.map((study, i) => (
        <li key={study.slug} className="work-card">
          <div className="work-card-text">
            <span className="index-num" aria-hidden="true">
              {two(i)}
            </span>
            <h3 className="index-title">
              <a className="row-link" href={study.href}>
                <WithArrow text={study.title} />
              </a>
            </h3>
            <p className="index-summary">{study.summary}</p>
            {i === 0 && study.engineering && (
              <dl className="index-halves">
                <div>
                  <dt>Product</dt>
                  <dd>{study.product}</dd>
                </div>
                <div>
                  <dt>Engineering</dt>
                  <dd>{study.engineering}</dd>
                </div>
              </dl>
            )}
            <ul className="tags" aria-label="Covers">
              {study.covers.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="work-card-shot">
            <img
              src={study.image.src}
              alt={study.image.alt}
              width={study.image.width}
              height={study.image.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The case studies as an index for an entry page, each row linking to one half. */
export function CaseStudyEntries({ half }: { half: "product" | "engineering" }) {
  const studies = caseStudies.filter((study) => half === "product" || study.engineering);
  return (
    <ol className="index">
      {studies.map((study, i) => (
        <li key={study.slug} className="index-row">
          <span className="index-num" aria-hidden="true">
            {two(i)}
          </span>
          <div className="index-main">
            <h3 className="index-title">{study.title}</h3>
            <p className="index-summary">
              {half === "product" ? study.product : study.engineering}
            </p>
            <a className="text-link row-link" href={study.engineering ? `${study.href}#${half}` : study.href}>
              <WithArrow
                text={study.engineering ? (half === "product" ? "Read the product side" : "Read the engineering side") : "Read the UX case study"}
              />
            </a>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Neetter and Roomalize: the only two projects. */
export function ProjectList({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="projects">
      <li className="project">
        <div className="project-shot">
          <img
            src="/images/neetter-web.webp"
            alt="Neetter on the web: the side menu, a feed of posts tagged with games, and trending games."
            width={1000}
            height={600}
            loading="lazy"
            decoding="async"
          />
        </div>
        <Heading>{neetter.name}</Heading>
        <p>
          {neetter.oneLine} {neetter.live}
        </p>
        <p className="meta">Founder · Product &amp; Engineering · {neetter.dates}</p>
        <p className="meta">{neetter.stack}</p>
        <p className="inline-links">
          <a className="text-link" href={neetter.url} {...newTab}>
            neetter.com
            <ArrowUpRight />
          </a>
          <a className="text-link" href="/work/neetter-ux-case-study/">
            <WithArrow text="UX case study" />
          </a>
        </p>
      </li>
      <li className="project">
        <div className="project-shot">
          <img
            src="/images/roomalize.webp"
            alt="Roomalize's landing page: “Turn 2D floor plans into furnished 3D spaces”, with a Start building button."
            width={1000}
            height={625}
            loading="lazy"
            decoding="async"
          />
        </div>
        <Heading>{roomalize.name}</Heading>
        <p>{roomalize.oneLine}</p>
        <p className="meta">Creator &amp; Developer · {roomalize.dates}</p>
        <p className="meta">{roomalize.stack}</p>
        <p className="inline-links">
          <a className="text-link" href={roomalize.url} {...newTab}>
            roomalize.vercel.app
            <ArrowUpRight />
          </a>
          <a className="text-link" href={roomalize.repo} {...newTab}>
            Source on GitHub
            <ArrowUpRight />
          </a>
        </p>
      </li>
    </ul>
  );
}

/** Roles, newest first, each with bullets written for the page's reader. */
export function RoleList({ bullets }: { bullets: Readonly<Record<string, readonly string[]>> }) {
  return (
    <ul className="roles">
      {roles.map((role) => (
        <li key={role.title} className="role">
          <p className="role-dates">{role.dates}</p>
          <div>
            <p className="role-title">{role.title}</p>
            <p className="role-org">
              {role.orgUrl ? <a href={role.orgUrl} {...newTab}>{role.org}</a> : role.org} · {role.place}
            </p>
            {bullets[role.org] && (
              <ul>
                {bullets[role.org]!.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SchoolList() {
  return (
    <ul className="roles">
      {schools.map((s) => (
        <li key={s.school} className="role">
          <p className="role-dates">{s.dates}</p>
          <div>
            <p className="role-title">{s.degree}</p>
            <p className="role-org">
              {s.school}, {s.unit} · {s.place} · GPA {s.gpa}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
