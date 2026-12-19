import type { CSSProperties } from "react";

import { ArrowLeft } from "@/components/Icons";
import { Page } from "@/components/SiteChrome";
import { NextUp } from "@/components/Study";
import { pageMeta } from "@/content/meta";
import { CaseStudyInteractions } from "./CaseStudyInteractions";

import "./case-study.css";

export const metadata = pageMeta({
  title: "Neetter UX case study",
  description:
    "A semester-long UX case study of Neetter: user research, AI-assisted design, wireframes, moderated summative usability testing, and the refined prototype.",
  path: "/work/neetter-ux-case-study/",
});

function barCount(count: number): CSSProperties {
  return { "--count": count } as CSSProperties;
}

export default function NeetterUXCaseStudy() {
  return (
    <Page current="work">
      <CaseStudyInteractions>
        <div className="wrap ux-study-back">
          <a className="back-link" href="/#case-studies">
            <ArrowLeft />
            All case studies
          </a>
        </div>
        <section className="hero" aria-labelledby="project-title">
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                UX case study <span aria-hidden="true">/</span> INFO 7375
              </p>
              <h1 id="project-title">
                Neetter<span>.</span>
              </h1>
              <p className="hero-subtitle">
                A clearer way to follow games and the people who play them.
              </p>
              <p className="hero-description">
                For my Northeastern University UX course, I redesigned a desktop prototype of
                Neetter to help first-week users recognize game editions, pick up conversations, and
                see who can view what they share.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#prototype-walkthrough">
                  Watch the prototype demo <span aria-hidden="true">↓</span>
                </a>
                <a className="text-link" href="#impact">
                  See test results <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <figure className="hero-figure">
              <a
                className="framed-image zoomable"
                href="/images/neetter-ux/refined-home.webp"
                aria-label="Enlarge the refined Neetter Following feed"
              >
                <img
                  src="/images/neetter-ux/refined-home.webp"
                  alt="Refined Neetter Following feed showing game-tagged updates, main navigation, and a game record with private tracking."
                  width="1440"
                  height="726"
                  fetchPriority="high"
                />
              </a>
              <figcaption>
                <span>Refined course prototype</span>
                <span>Following feed</span>
              </figcaption>
            </figure>
            <dl className="project-meta">
              <div>
                <dt>Role</dt>
                <dd>UX researcher &amp; designer</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>Desktop web prototype</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>October–December 2026</dd>
              </div>
              <div>
                <dt>Methods</dt>
                <dd>Task observation, walkthroughs, moderated testing</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="metrics-band">
          <div className="wrap metric-grid" aria-label="Study at a glance">
            <div>
              <strong>5</strong>
              <span>participants in early moderated task sessions</span>
            </div>
            <div>
              <strong>4</strong>
              <span>participants in the final moderated study</span>
            </div>
            <div>
              <strong>43.75%</strong>
              <span>error-free success in the baseline test</span>
            </div>
            <div>
              <strong>
                7.5<span className="score-unit">/10</span>
              </strong>
              <span>mean overall ease in the baseline test</span>
            </div>
          </div>
        </div>

        <section className="case-section" id="problem" aria-labelledby="problem-title">
          <div className="wrap intro-grid">
            <div className="section-heading">
              <p className="eyebrow">Problem statement</p>
              <h2 id="problem-title">
                Following, tracking, and sharing needed clearer boundaries.
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                Neetter brings game discovery, play tracking, and community conversations into one
                interface. First-week PC gamers had to work out which controls subscribed them to
                updates, saved a personal record, or published something for others to see.
              </p>
              <p>
                My three objectives were to make followed games easy to find again, clarify the
                audience before sending or publishing, and give users a direct way to verify what
                they saved.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section tinted" id="research" aria-labelledby="research-title">
          <div className="wrap">
            <div className="section-heading intro-grid">
              <div>
                <p className="eyebrow">User research &amp; insights</p>
                <h2 id="research-title">Where players lost their place</h2>
              </div>
              <p>
                I observed five players working through tasks and interviewed two game development
                club officers about community needs. I used the player journey map and 23 distinct
                user needs to prioritize discovery, following, posting, tracking, and messaging.
                Club administration stayed outside the prototype scope.
              </p>
            </div>
            <div className="insight-grid">
              <article>
                <h3>Find it again</h3>
                <p>
                  The journey map flagged returning to a followed game as the hardest step. I made
                  Followed Games a labeled Profile destination and kept edition details visible.
                </p>
              </article>
              <article>
                <h3>Keep a private record</h3>
                <p>
                  Players needed a place to record what they were playing without having to rate the
                  game or share an opinion. That led to an optional, private rating in My Games.
                </p>
              </article>
              <article>
                <h3>Know the audience</h3>
                <p>
                  Players needed to tell who would see a post, review, or message. I put audience
                  and recipient wording next to the action.
                </p>
              </article>
            </div>
            <figure className="research-quote">
              <blockquote>“Yeah, I can’t find my games.”</blockquote>
              <figcaption>
                P-005 · Early UX Study · Looking for followed games in Profile
              </figcaption>
            </figure>
            <p className="persona">
              <strong>Design target</strong> Riley, a composite first-week PC gamer, looks up titles
              heard about from friends and creators, keeps track of games, and returns to the same
              communities. The persona combines patterns from the research.
            </p>
            <p className="related-study">
              See <a href="/work/usability-study/">From a usability study to fixes</a> for the
              companion case study about changes shipped to the live Neetter product following the
              early research.
            </p>
          </div>
        </section>

        <section className="case-section" id="design" aria-labelledby="design-title">
          <div className="wrap">
            <div className="section-heading intro-grid">
              <div>
                <p className="eyebrow">Design approach</p>
                <h2 id="design-title">From grayscale wireframes to a tested prototype</h2>
              </div>
              <p>
                I turned the research into five end-to-end tasks. Each course assignment moved those
                tasks from requirements and wireframes to an interactive design I could test and
                refine.
              </p>
            </div>

            <section
              className="course-progression"
              id="course-progress"
              aria-labelledby="course-progress-title"
            >
              <h3 id="course-progress-title">Project across the course</h3>
              <ol role="list">
                <li>
                  <strong>UX Study</strong>
                  <p>
                    Five moderated task sessions surfaced problems with re-finding games and
                    recognizing who could see a post. Two interviews with club officers added
                    community context.
                  </p>
                </li>
                <li>
                  <strong>User Research, User Needs and Design Requirements</strong>
                  <p>
                    I grouped the evidence into 23 distinct needs and used a composite persona and
                    journey map to prioritize the first-week player experience.
                  </p>
                </li>
                <li>
                  <strong>Low-Fidelity Prototype Generation</strong>
                  <p>
                    Task analysis and use cases informed the product requirements document and five
                    wireframed flows. The wireframes gave game discovery, private tracking, and
                    public sharing distinct destinations and controls.
                  </p>
                </li>
                <li>
                  <strong>Cognitive Walkthrough with Synthetic Users</strong>
                  <p>
                    Two AI walkthroughs of posting and messaging informed three changes. I explained
                    where tagged posts could appear, clarified the private inbox, and added a Sent
                    state.
                  </p>
                </li>
                <li>
                  <strong>High-Fidelity Prototyping with AI</strong>
                  <p>
                    I built an interactive Stitch prototype with dark surfaces, labeled violet
                    actions, and a distinct mint keyboard-focus indicator. I verified that a failed
                    post or message preserved the editable draft for retry.
                  </p>
                </li>
                <li>
                  <strong>Final Usability Testing Part 1</strong>
                  <p>
                    I moderated and recorded four sessions covering the five tasks. I used
                    transcripts and the recordings to score attempts, check errors and help
                    requests, and collect satisfaction ratings.
                  </p>
                </li>
                <li>
                  <strong>Final Usability Testing Part 2</strong>
                  <p>
                    I analyzed task results, reviewed evidence for the 23 requirements, and verified
                    four revised Stitch flows. Localized game titles, community filters, and
                    private-chat AI consent remained open for dedicated checks.
                  </p>
                </li>
              </ol>
            </section>

            <div className="wireframe-grid">
              <figure className="project-screen">
                <a
                  className="screen-image zoomable wireframe"
                  href="/images/neetter-ux/wireframe-home.webp"
                  aria-label="Enlarge the early Following feed wireframe"
                >
                  <img
                    src="/images/neetter-ux/wireframe-home.webp"
                    alt="Early grayscale Following feed with the latest posts in the middle and the active game record on the right."
                    width="1280"
                    height="1022"
                    loading="lazy"
                  />
                </a>
                <figcaption>
                  <strong>Early wireframe · Following feed</strong>
                  <span>
                    A separate Discover destination let Following stay focused on updates.
                  </span>
                </figcaption>
              </figure>
              <figure className="project-screen">
                <a
                  className="screen-image zoomable wireframe"
                  href="/images/neetter-ux/wireframe-message.webp"
                  aria-label="Enlarge the early private conversation wireframe"
                >
                  <img
                    src="/images/neetter-ux/wireframe-message.webp"
                    alt="Early grayscale private conversation showing Alex Park’s name, a Private label, and a message field."
                    width="1280"
                    height="1022"
                    loading="lazy"
                  />
                </a>
                <figcaption>
                  <strong>Early wireframe · Private conversation</strong>
                  <span>
                    The recipient name and Private label stayed visible beside the conversation.
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="method-panel">
              <div>
                <p className="eyebrow">Final usability test</p>
                <h3>Four moderated sessions, five tasks each</h3>
              </div>
              <div>
                <p>
                  Participants browsed for updates, published a post and replied, followed and
                  reopened a game, tracked progress and reviewed it, and sent and reopened a private
                  message. I recorded the screen and voices, transcribed the sessions, and verified
                  task outcomes and errors against the recordings.
                </p>
                <p>
                  The analysis counted error-free task completion, errors, requests for help,
                  verifiable elapsed times, and post-test ratings. The four participants were 21–28
                  years old. One was female and three were male.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="case-section case-dark" id="solution" aria-labelledby="solution-title">
          <div className="wrap">
            <div className="section-heading intro-grid">
              <div>
                <p className="eyebrow">Solution overview</p>
                <h2 id="solution-title">Make the next action visible at the point of decision.</h2>
              </div>
              <div>
                <p>
                  The refined design keeps game identity, audience, and save status close to the
                  relevant controls. Focus indicators and visible action text provide cues beyond
                  color.
                </p>
                <a
                  className="text-link"
                  href="https://stitch.google.com/preview/2250509301618047886?node-id=node_759962633081363297"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try the interactive Stitch prototype (Google sign-in){" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <figure
              className="prototype-walkthrough"
              id="prototype-walkthrough"
              aria-labelledby="walkthrough-title"
            >
              <h3 id="walkthrough-title">Final prototype walkthrough</h3>
              <video
                controls
                playsInline
                preload="none"
                poster="/images/neetter-ux/refined-demo-poster.jpg"
                width="1440"
                height="960"
                aria-label="Silent walkthrough of Neetter’s final prototype"
                aria-describedby="walkthrough-description"
              >
                <source src="/images/neetter-ux/refined-demo.mp4" type="video/mp4" />
                <a href="/images/neetter-ux/refined-demo.mp4">Open the walkthrough video</a>
              </video>
              <figcaption id="walkthrough-description">
                The walkthrough uses sample content in the refined Stitch prototype. It shows how to
                confirm a reply’s author, reopen a published review, and find a sent private message
                again.
              </figcaption>
            </figure>

            <div className="comparisons" data-tabs>
              <div
                className="compare-nav"
                data-tab-list
                aria-label="Compare the tested and refined screens"
              >
                <a href="#comparison-reply" data-tab>
                  Reply target
                </a>
                <a href="#comparison-review" data-tab>
                  Review verification
                </a>
                <a href="#comparison-messages" data-tab>
                  Message return
                </a>
              </div>

              <section
                id="comparison-reply"
                className="comparison"
                data-panel
                aria-label="Reply target comparison"
              >
                <header className="comparison-intro">
                  <div>
                    <h3>Put the selected author in the reply heading.</h3>
                    <p>
                      A participant replied to their own post during testing. The refined composer
                      names the selected author in its heading, keeps the parent excerpt beside the
                      reply, and names the author again in the publish confirmation.
                    </p>
                  </div>
                </header>
                <div className="comparison-grid">
                  <figure>
                    <a
                      className="comparison-image zoomable"
                      href="/images/neetter-ux/baseline-reply.webp"
                      aria-label="Enlarge tested reply composer"
                    >
                      <img
                        src="/images/neetter-ux/baseline-reply.webp"
                        alt="Tested reply dialog with the heading Reply to Post and the author in the body."
                        width="512"
                        height="440"
                        loading="lazy"
                      />
                    </a>
                    <figcaption>
                      <span>Tested version</span>
                      <strong>Generic “Reply to Post” heading</strong>
                    </figcaption>
                  </figure>
                  <figure>
                    <a
                      className="comparison-image zoomable"
                      href="/images/neetter-ux/refined-reply.webp"
                      aria-label="Enlarge refined reply composer"
                    >
                      <img
                        src="/images/neetter-ux/refined-reply.webp"
                        alt="Refined reply dialog headed Reply to Rift Studio Ops with a parent-post excerpt and Public reply label."
                        width="512"
                        height="442"
                        loading="lazy"
                      />
                    </a>
                    <figcaption>
                      <span>Refined version</span>
                      <strong>Author named in the heading</strong>
                    </figcaption>
                  </figure>
                </div>
              </section>

              <section
                id="comparison-review"
                className="comparison"
                data-panel
                aria-label="Review verification comparison"
              >
                <header className="comparison-intro">
                  <div>
                    <h3>Give review publication a direct verification path.</h3>
                    <p>
                      One participant declared the task complete before showing the review. The
                      confirmation now opens the saved review directly. Publishing a public rating
                      leaves the private My Games rating independent.
                    </p>
                  </div>
                </header>
                <div className="comparison-grid">
                  <figure>
                    <a
                      className="comparison-image zoomable tall"
                      href="/images/neetter-ux/baseline-review.webp"
                      aria-label="Enlarge the tested profile after publishing"
                    >
                      <img
                        src="/images/neetter-ux/baseline-review.webp"
                        alt="Tested prototype opens Profile after publishing, with Followed Games selected and Reviews available as a tab."
                        width="684"
                        height="613"
                        loading="lazy"
                      />
                    </a>
                    <figcaption>
                      <span>Tested version</span>
                      <strong>General Profile view after publishing</strong>
                    </figcaption>
                  </figure>
                  <figure>
                    <a
                      className="comparison-image zoomable tall"
                      href="/images/neetter-ux/refined-review.webp"
                      aria-label="Enlarge the refined review confirmation"
                    >
                      <img
                        src="/images/neetter-ux/refined-review.webp"
                        alt="Refined review editor displays a successful publication message and a View published review button."
                        width="684"
                        height="674"
                        loading="lazy"
                      />
                    </a>
                    <figcaption>
                      <span>Refined version</span>
                      <strong>Direct link to the published review</strong>
                    </figcaption>
                  </figure>
                </div>
              </section>

              <section
                id="comparison-messages"
                className="comparison"
                data-panel
                aria-label="Message navigation comparison"
              >
                <header className="comparison-intro">
                  <div>
                    <h3>Name the destination for the return control.</h3>
                    <p>
                      Two attempts reached Sent without independently reopening the conversation.
                      The revised header says Back to Messages, and the inbox shows the last sent
                      message as a preview.
                    </p>
                  </div>
                </header>
                <div className="comparison-grid">
                  <figure>
                    <a
                      className="comparison-image zoomable tall"
                      href="/images/neetter-ux/baseline-message.webp"
                      aria-label="Enlarge the tested private conversation"
                    >
                      <img
                        src="/images/neetter-ux/baseline-message.webp"
                        alt="Tested private conversation with a small Inbox return control in the header."
                        width="684"
                        height="715"
                        loading="lazy"
                      />
                    </a>
                    <figcaption>
                      <span>Tested version</span>
                      <strong>“Inbox” return label</strong>
                    </figcaption>
                  </figure>
                  <figure>
                    <a
                      className="comparison-image zoomable tall"
                      href="/images/neetter-ux/refined-message.webp"
                      aria-label="Enlarge the refined private conversation"
                    >
                      <img
                        src="/images/neetter-ux/refined-message.webp"
                        alt="Refined private conversation with a Back to Messages control and a persistent recipient name."
                        width="684"
                        height="715"
                        loading="lazy"
                      />
                    </a>
                    <figcaption>
                      <span>Refined version</span>
                      <strong>“Back to Messages” names the destination</strong>
                    </figcaption>
                  </figure>
                </div>
              </section>
            </div>

            <div className="follow-note">
              <div>
                <h3>Start with a followable Switch edition.</h3>
                <p>
                  The tested build opened with the Remastered edition already followed. The refined
                  demo starts that edition unfollowed and links to Followed Games after a successful
                  follow. The original edition remains followed in the demo.
                </p>
              </div>
              <a
                className="text-link"
                href="/images/neetter-ux/refined-game.webp"
                target="_blank"
                rel="noopener noreferrer"
              >
                View the refined game screen <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="case-section" id="impact" aria-labelledby="impact-title">
          <div className="wrap">
            <div className="section-heading intro-grid">
              <div>
                <p className="eyebrow">Outcome &amp; impact</p>
                <h2 id="impact-title">What the usability test showed</h2>
              </div>
              <p>
                Participants completed 7 of 16 scorable attempts without errors or directional help.
                Updating a game record and review, and sending and retrieving a private message,
                each had one clean completion out of four.
              </p>
            </div>

            <div className="results-grid">
              <figure className="chart" aria-labelledby="outcomes-title">
                <div className="chart-title">
                  <h3 id="outcomes-title">Task outcomes</h3>
                  <span>4 attempts per task</span>
                </div>
                <ul className="chart-legend" aria-label="Outcome legend">
                  <li>
                    <span className="swatch clean"></span>Clean
                  </li>
                  <li>
                    <span className="swatch errors"></span>Completed with errors
                  </li>
                  <li>
                    <span className="swatch incomplete"></span>Incomplete
                  </li>
                  <li>
                    <span className="swatch excluded"></span>Unscorable
                  </li>
                </ul>
                <div className="bar-chart" aria-hidden="true">
                  <div className="chart-row">
                    <span>Browse &amp; discover</span>
                    <div className="bar">
                      <span className="clean" style={barCount(3)}>
                        3
                      </span>
                      <span className="incomplete" style={barCount(1)}>
                        1
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Publish &amp; reply</span>
                    <div className="bar">
                      <span className="clean" style={barCount(2)}>
                        2
                      </span>
                      <span className="errors" style={barCount(1)}>
                        1
                      </span>
                      <span className="incomplete" style={barCount(1)}>
                        1
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Follow &amp; reopen</span>
                    <div className="bar">
                      <span className="excluded" style={barCount(4)}>
                        4
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Track &amp; review</span>
                    <div className="bar">
                      <span className="clean" style={barCount(1)}>
                        1
                      </span>
                      <span className="errors" style={barCount(1)}>
                        1
                      </span>
                      <span className="incomplete" style={barCount(2)}>
                        2
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Send &amp; retrieve</span>
                    <div className="bar">
                      <span className="clean" style={barCount(1)}>
                        1
                      </span>
                      <span className="incomplete" style={barCount(3)}>
                        3
                      </span>
                    </div>
                  </div>
                  <div className="chart-row axis">
                    <span>Task attempts</span>
                    <div>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                    </div>
                  </div>
                </div>
                <figcaption>
                  AI-assisted visualization from the verified Part 1 task log. Clean means every
                  criterion was met without an error or directional help.
                </figcaption>
                <details className="chart-details">
                  <summary>Read the task counts and rates</summary>
                  <div
                    className="table-scroll"
                    tabIndex={0}
                    role="region"
                    aria-label="Task data table"
                  >
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Task</th>
                          <th scope="col">Clean</th>
                          <th scope="col">With errors</th>
                          <th scope="col">Incomplete</th>
                          <th scope="col">Unscorable</th>
                          <th scope="col">Clean rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Browse &amp; discover</th>
                          <td>3</td>
                          <td>0</td>
                          <td>1</td>
                          <td>0</td>
                          <td>75%</td>
                        </tr>
                        <tr>
                          <th scope="row">Publish &amp; reply</th>
                          <td>2</td>
                          <td>1</td>
                          <td>1</td>
                          <td>0</td>
                          <td>50%</td>
                        </tr>
                        <tr>
                          <th scope="row">Follow &amp; reopen</th>
                          <td>0</td>
                          <td>0</td>
                          <td>0</td>
                          <td>4</td>
                          <td>N/A</td>
                        </tr>
                        <tr>
                          <th scope="row">Track &amp; review</th>
                          <td>1</td>
                          <td>1</td>
                          <td>2</td>
                          <td>0</td>
                          <td>25%</td>
                        </tr>
                        <tr>
                          <th scope="row">Send &amp; retrieve</th>
                          <td>1</td>
                          <td>0</td>
                          <td>3</td>
                          <td>0</td>
                          <td>25%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </details>
              </figure>
              <aside className="result-facts" aria-label="Baseline performance and satisfaction">
                <div>
                  <strong>56.25%</strong>
                  <p>
                    failed the error-free criterion (9 of 16). Two of those attempts were completed
                    with errors.
                  </p>
                </div>
                <div>
                  <strong>
                    5 <span>errors</span>
                  </strong>
                  <p>
                    across 16 scorable attempts, or 0.31 per attempt. Participants made four
                    requests for help.
                  </p>
                </div>
                <div>
                  <strong>75%</strong>
                  <p>
                    agreed or strongly agreed that they were satisfied (3 of 4). Median satisfaction
                    was 4.5/5.
                  </p>
                </div>
                <div>
                  <strong>
                    7.5<span>/10</span>
                  </strong>
                  <p>
                    mean overall ease. The ratings 6, 9, 7, and 8 total 30 points across four
                    people.
                  </p>
                </div>
              </aside>
            </div>

            <div className="survey-grid">
              <figure className="chart" aria-labelledby="survey-title">
                <div className="chart-title">
                  <h3 id="survey-title">Post-test survey agreement</h3>
                  <span>4 responses per item</span>
                </div>
                <ul className="chart-legend" aria-label="Survey response legend">
                  <li>
                    <span className="swatch neither"></span>3 Neither
                  </li>
                  <li>
                    <span className="swatch agree"></span>4 Agree
                  </li>
                  <li>
                    <span className="swatch strongly"></span>5 Strongly agree
                  </li>
                </ul>
                <div className="bar-chart">
                  <div className="chart-row">
                    <span>Ease of use</span>
                    <div className="bar" role="img" aria-label="1 neither, 3 agree">
                      <span className="neither" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                      <span className="agree" style={barCount(3)} aria-hidden="true">
                        3
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Findability</span>
                    <div className="bar" role="img" aria-label="1 neither, 3 agree">
                      <span className="neither" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                      <span className="agree" style={barCount(3)} aria-hidden="true">
                        3
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Action feedback</span>
                    <div className="bar" role="img" aria-label="1 agree, 3 strongly agree">
                      <span className="agree" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                      <span className="strongly" style={barCount(3)} aria-hidden="true">
                        3
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Audience clarity</span>
                    <div
                      className="bar"
                      role="img"
                      aria-label="1 neither, 2 agree, 1 strongly agree"
                    >
                      <span className="neither" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                      <span className="agree" style={barCount(2)} aria-hidden="true">
                        2
                      </span>
                      <span className="strongly" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                    </div>
                  </div>
                  <div className="chart-row">
                    <span>Overall satisfaction</span>
                    <div
                      className="bar"
                      role="img"
                      aria-label="1 neither, 1 agree, 2 strongly agree"
                    >
                      <span className="neither" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                      <span className="agree" style={barCount(1)} aria-hidden="true">
                        1
                      </span>
                      <span className="strongly" style={barCount(2)} aria-hidden="true">
                        2
                      </span>
                    </div>
                  </div>
                  <div className="chart-row axis" aria-hidden="true">
                    <span>Participants</span>
                    <div>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                    </div>
                  </div>
                </div>
                <figcaption>
                  AI-assisted visualization from the Part 1 survey. The response scale ran from 1 to
                  5. No participant selected 1 or 2.
                </figcaption>
              </figure>
              <aside className="survey-reading">
                <h3>Feedback worked better than findability</h3>
                <p>
                  All four participants agreed or strongly agreed they could tell when an action
                  worked. Three of four agreed they could find the information or actions they
                  needed.
                </p>
              </aside>
            </div>

            <div className="scope-note">
              <h3>Timing and scoring limits</h3>
              <p>
                Two attempts had verifiable times, 118 seconds for browse and discover and 41
                seconds for publish and reply. All four follow attempts were unscorable because the
                game started followed. None of the four revised interface criteria were present at
                baseline. All four were verified in the refined prototype. Participant performance
                was measured on the baseline only.
              </p>
            </div>

            <div className="quote-heading">
              <h3>From participant feedback to design changes</h3>
              <p>Text excerpts from the timestamped final-session transcripts.</p>
            </div>
            <div className="quote-grid">
              <figure>
                <blockquote>“I’m not really sure where to find that.”</blockquote>
                <figcaption>FT02 · 05:20 · Browsing for a game update</figcaption>
                <p>
                  <strong>Design implication</strong> Make Following easier to distinguish from the
                  catalog. This remains a priority.
                </p>
              </figure>
              <figure>
                <blockquote>“I didn’t really understand what private rating is.”</blockquote>
                <figcaption>FT01 · 14:01–14:12 · Debrief on play tracking</figcaption>
                <p>
                  <strong>Design change</strong> Clarified private tracking and public reviews, then
                  added a direct link to check the published review.
                </p>
              </figure>
              <figure>
                <blockquote>“I wasn’t sure what it meant to go back.”</blockquote>
                <figcaption>FT01 · 13:53–13:57 · Debrief on private messages</figcaption>
                <p>
                  <strong>Design change</strong> Renamed the return control Back to Messages and
                  showed the recent message in the inbox.
                </p>
              </figure>
            </div>
          </div>
        </section>

        <section className="case-section tinted" id="lessons" aria-labelledby="lessons-title">
          <div className="wrap">
            <div className="section-heading intro-grid">
              <div>
                <p className="eyebrow">Lessons learned</p>
                <h2 id="lessons-title">What I’d improve in the next iteration.</h2>
              </div>
              <p>
                Overall ease averaged 7.5/10 while fewer than half the scorable attempts were
                error-free. The ratings capture perceived ease. The task records show where
                participants needed help or recovery.
              </p>
            </div>
            <div className="reflection-grid">
              <article>
                <h3>Keep the signals that helped</h3>
                <p>
                  Participants used the private recipient label and the Sent state to understand
                  where a message went. I kept those cues and changed the route back to the inbox.
                </p>
              </article>
              <article>
                <h3>Prioritize navigation and edition identity</h3>
                <p>
                  I would sharpen the route from the catalog to Following and give game edition,
                  year, and platform more prominence where titles appear together.
                </p>
              </article>
              <article>
                <h3>Set up each task for measurement</h3>
                <p>
                  I would verify the initial follow state on a fresh session and give an audible
                  start cue after each full scenario. Those checks would give more usable timing and
                  completion records.
                </p>
              </article>
            </div>

            <div className="ai-section">
              <div>
                <p className="eyebrow">AI tools &amp; reflection</p>
                <h3>How AI supported the work</h3>
              </div>
              <dl className="tool-list">
                <div>
                  <dt>ChatGPT</dt>
                  <dd>
                    Supported synthetic walkthroughs and structured task, event, and survey records.
                    I treated the demo account’s name mismatch as a test setup detail and focused
                    the redesign on issues with audience and message status.
                  </dd>
                </div>
                <div>
                  <dt>Stitch AI</dt>
                  <dd>
                    Produced wireframe and refined prototype iterations from scoped prompts. I gave
                    each revised action an observable success check, such as reopening the saved
                    review at 4/5.
                  </dd>
                </div>
                <div>
                  <dt>Dovetail AI</dt>
                  <dd>
                    Produced timestamped transcripts. I checked the selected quotes, task
                    boundaries, and what happened on screen against the session evidence.
                  </dd>
                </div>
                <div>
                  <dt>Codex &amp; Python</dt>
                  <dd>
                    Recomputed the score and denominators, mapped evidence to requirements, and
                    generated the chart and case study. I kept the unscorable follow attempts and
                    missing timings visible in the reporting.
                  </dd>
                </div>
              </dl>
            </div>

            <details className="references">
              <summary>Case study sources</summary>
              <ul>
                <li>
                  UX Study observation and interview materials, plus the User Research, User Needs
                  and Design Requirements evidence sheet, persona, and journey map.
                </li>
                <li>
                  Low-Fidelity Prototype Generation task analysis, use cases, product requirements
                  document, and wireframes.
                </li>
                <li>
                  Cognitive Walkthrough with Synthetic Users method reflection and issue log, plus
                  the High-Fidelity Prototyping with AI design justification and verification notes.
                </li>
                <li>
                  Final Usability Testing Part 1, participant recordings, timestamped transcripts,
                  and verified task and survey data.
                </li>
                <li>
                  Final Usability Testing Part 2, before-and-after Stitch checks and UX requirements
                  compliance review.
                </li>
                <li>
                  INFO 7375 Week 12, <cite>UX Case Study</cite>, for the portfolio structure.
                </li>
              </ul>
            </details>
          </div>
        </section>

        <div className="wrap">
          <NextUp slug="neetter-ux-case-study" />
        </div>
      </CaseStudyInteractions>
    </Page>
  );
}
