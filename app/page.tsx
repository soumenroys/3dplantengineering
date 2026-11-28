// app/page.tsx
import Link from "next/link";
import Book3D from "@/components/Book3D";
import Explorer from "@/components/Explorer";
import Frameworks from "@/components/Frameworks";
import ChapterExplorer from "@/components/ChapterExplorer";
import BuyPanel, { MobileBuyBar } from "@/components/BuyPanel";
import { AUDIENCE, AUTHORS, BOOK, CHAPTERS, FAQ, FOREWORD, PORTFOLIO_URL, SECTORS, SOCIAL } from "@/lib/book";
import { getAllPosts } from "./lib/posts";

const HIGHLIGHTS = [
  "Set up a 3D engineering environment, hardware and software",
  "Build the 3D modelling workflow, SOPs, reviews and clash resolution",
  "Run distributed teams on one model across locations",
  "Use the plant database as engineering intelligence",
  "Customize libraries and commodity-code bulk items for BOQ",
  "Capture reality with satellite, GIS, photogrammetry, LiDAR and GPR",
  "Move from the 3D model to a working digital twin",
  "Manage documents for 3D deliverables, on premises or in the cloud",
  "Apply capital project lifecycle management (cPLM) and ISO 19650",
  "Connect BIM with ERP, MES and SCADA in the Industry 4.0 stack",
  "Understand where AI, ML, NLP, RPA and blockchain fit",
  "Carry the as-built model into operation and maintenance",
];

const HL_CH = [5, 2, 1, 3, 4, 6, 6, 7, 8, 9, 9, 9];
const IDEA_CH = [1, 3, 5];
const AUD_CH = [2, 8, 1, 6];
const chap = (n: number) => CHAPTERS[n - 1];

const IDEAS = [
  {
    h: "The model is the database",
    p: "Every pump, valve and beam carries its data. Drawings, line lists, valve lists and BOQs are extracted from it, not drafted again.",
  },
  {
    h: "Intelligence flows downstream",
    p: "An attribute entered once in an intelligent P&ID reaches the 3D model, analysis, procurement and maintenance without being typed again.",
  },
  {
    h: "One model for the whole life",
    p: "The same model and database serve design, construction, commissioning, and then operation, maintenance and expansion.",
  },
];

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="wrap hero" id="top">
        <div>
          <div className="kick">The book</div>
          <h1>
            Mastering <span className="three">3D</span> Plant Engineering, Digitalisation &amp; Automation
          </h1>
          <p className="sub">
            How intelligent 3D models, reality capture and plant data carry a capital project from the first P&amp;ID to a working
            digital twin.
          </p>
          <p className="by">
            By S. B. Sengupta &amp;{" "}
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener">
              Soumen Roy
            </a>{" "}
            · Foreword by Prof. Suman Chakraborty, IIT Kharagpur
          </p>
          <div className="ctas">
            <a className="btn pri" href="#buy">
              Buy the book
            </a>
            <a className="btn ghost" href={BOOK.sample} target="_blank" rel="noopener">
              Read a sample (PDF)
            </a>
            <a className="btn ghost" href="#chapters">
              Explore the chapters
            </a>
          </div>
          <div className="facts rv">
            <a className="fact" href="#chapters">
              <b data-count="9">9</b>
              <span>chapters →</span>
            </a>
            <a className="fact" href="#explore">
              <b data-count="8">8</b>
              <span>digitalization techniques →</span>
            </a>
            <a className="fact" href="#frameworks">
              <b>LOD 500</b>
              <span>mass model to as-built →</span>
            </a>
            <a className="fact" href="#frameworks">
              <b>4D–7D</b>
              <span>time, cost, ESG, O&amp;M →</span>
            </a>
          </div>
        </div>
        <Book3D />
      </section>

      {/* ── Foreword ─────────────────────────────────────────── */}
      <section className="wrap">
        <figure className="card foreword rv" style={{ margin: 0 }}>
          <span className="qm" aria-hidden="true">
            “
          </span>
          <div>
            <q>{FOREWORD.quote}</q>
            <figcaption className="who">
              <b>{FOREWORD.name}</b> · {FOREWORD.role} · from the Foreword
            </figcaption>
          </div>
        </figure>
      </section>

      {/* ── About ────────────────────────────────────────────── */}
      <section className="sec" id="about">
        <div className="wrap">
          <div className="kick">About the book</div>
          <h2>
            Plant engineering knowledge that was <span className="serif-i">closely guarded</span>, written down
          </h2>
          <p className="lead">
            3D plant engineering has existed for two decades, yet most of its know-how stayed with a few software vendors and system
            engineers. Drawing on projects in oil and gas, mining and materials, power and process plants, the authors set out the
            whole subject in one place: the models, the data inside them, the tools that capture the real plant, and how all of it
            serves the plant for life.
          </p>
          <div className="tri" style={{ marginTop: 26 }}>
            {IDEAS.map((x, i) => (
              <Link key={x.h} href={`/chapters/${chap(IDEA_CH[i]).slug}`} className="card tool rv drill">
                <h3>{x.h}</h3>
                <p className="note" style={{ minHeight: 0 }}>
                  {x.p}
                </p>
                <span className="go">Chapter {IDEA_CH[i]}: {chap(IDEA_CH[i]).short} →</span>
              </Link>
            ))}
          </div>

          <h3 style={{ margin: "40px 0 0", fontSize: 20, letterSpacing: "-.02em" }}>What the book helps you do</h3>
          <div className="four" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {HIGHLIGHTS.map((h, i) => (
              <Link key={h} href={`/chapters/${chap(HL_CH[i]).slug}`} className="card who rv drill" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span className="mono" style={{ color: "var(--warm)", fontWeight: 700, fontSize: 12, marginTop: 2 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ display: "grid", gap: 4 }}>
                  <span style={{ color: "var(--ink)", fontSize: 14.5 }}>{h}</span>
                  <span className="go">Chapter {HL_CH[i]} →</span>
                </span>
              </Link>
            ))}
          </div>

          <h3 style={{ margin: "40px 0 0", fontSize: 20, letterSpacing: "-.02em" }}>Who it is for</h3>
          <div className="four">
            {AUDIENCE.map((a, i) => (
              <Link key={a.t} href={`/chapters/${chap(AUD_CH[i]).slug}`} className="card who rv drill">
                <b>{a.t}</b>
                <span>{a.d}</span>
                <span className="go">Start with Chapter {AUD_CH[i]} →</span>
              </Link>
            ))}
          </div>
          <div className="filters">
            {SECTORS.map((s) => (
              <span key={s} className="chip pop">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explorer ─────────────────────────────────────────── */}
      <section className="sec alt" id="explore">
        <div className="wrap">
          <div className="kick">Chapter 6 · interactive</div>
          <h2>From satellite to underground</h2>
          <p className="lead">
            Eight ways to capture the real world, and the 3D plant model they all plug into. Tap a number to see what each technique
            does and how its data joins the model, or play the tour.
          </p>
          <Explorer />
        </div>
      </section>

      {/* ── Chapters ─────────────────────────────────────────── */}
      <section className="sec" id="chapters">
        <div className="wrap">
          <div className="kick">Inside the book</div>
          <h2>Nine chapters, from fundamentals to Industry 4.0</h2>
          <p className="lead">Filter by theme, then open any chapter for its summary, key ideas, sections and a figure from the book.</p>
          <ChapterExplorer />
          <div style={{ marginTop: 18 }}>
            <Link className="btn ghost" href="/chapters">
              See all chapters on one page →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Frameworks ───────────────────────────────────────── */}
      <section className="sec alt" id="frameworks">
        <div className="wrap">
          <div className="kick">Try the frameworks</div>
          <h2>Three ideas from the book you can play with</h2>
          <p className="lead">How a model matures through the reviews, what each extra dimension adds, and how plant systems stack up from sensors to the cloud.</p>
          <Frameworks />
        </div>
      </section>

      {/* ── Authors ──────────────────────────────────────────── */}
      <section className="sec" id="authors">
        <div className="wrap">
          <div className="kick">Authors</div>
          <h2>Two careers across design, engineering and plant operations</h2>
          <div className="two">
            {AUTHORS.map((a) => (
              <article key={a.name} className="card author rv">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt={`Portrait of ${a.name}`} loading="lazy" width={110} height={130} />
                <div>
                  <h3>
                    {a.name === "Soumen Roy" ? (
                      <a href={PORTFOLIO_URL} target="_blank" rel="noopener">
                        {a.name}
                      </a>
                    ) : (
                      a.name
                    )}
                  </h3>
                  <p>{a.bio}</p>
                  <div className="creds">{a.creds}</div>
                  <div className="links">
                    {a.links.map((l) => (
                      <a key={l.url} className="chip" href={l.url} target="_blank" rel="noopener">
                        {l.label === "Portfolio" ? "soumenroy.com ↗" : `${l.label} ↗`}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Buy ──────────────────────────────────────────────── */}
      <section className="sec alt" id="buy">
        <div className="wrap">
          <div className="kick">Get your copy</div>
          <h2>Buy the book wherever you are</h2>
          <p className="lead">Amazon in 15 countries, Flipkart in India, or straight from the publisher.</p>
          <BuyPanel />
        </div>
      </section>

      {/* ── Resources ────────────────────────────────────────── */}
      <section className="sec" id="resources">
        <div className="wrap">
          <div className="kick">Read and share</div>
          <h2>Sample, press kit and articles</h2>
          <div className="res">
            <a className="card rv" href={BOOK.sample} target="_blank" rel="noopener">
              <small>PDF</small>
              <h3>Read a sample</h3>
              <p>A short excerpt to get a feel for the book.</p>
            </a>
            <a className="card rv" href={BOOK.pressZip}>
              <small>ZIP</small>
              <h3>Press kit</h3>
              <p>Cover, author photos and bios for media and event organisers.</p>
            </a>
            <a className="card rv" href={BOOK.pressSheet} target="_blank" rel="noopener">
              <small>PDF</small>
              <h3>One-page press sheet</h3>
              <p>The book at a glance, on a single page.</p>
            </a>
            {posts.map((p) => (
              <Link key={p.slug} className="card rv" href={`/blog/${p.slug}`}>
                <small>Blog · {p.date.slice(0, 7)}</small>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="sec alt" id="faq">
        <div className="wrap">
          <div className="kick">FAQ</div>
          <h2>Questions readers ask</h2>
          <div className="faq">
            {FAQ.map((f, i) => (
              <details key={f.q} className="card rv" open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────── */}
      <section className="sec" id="contact">
        <div className="wrap">
          <div className="kick">Contact</div>
          <h2>Talks, bulk orders, press or a question</h2>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
            <a className="btn pri" href={`mailto:${BOOK.email}?subject=Enquiry:%203D%20Plant%20Engineering`}>
              Email {BOOK.email}
            </a>
            <a className="btn ghost" href={SOCIAL.linkedin} target="_blank" rel="noopener">
              LinkedIn (book) ↗
            </a>
            <a className="btn ghost" href={SOCIAL.youtube} target="_blank" rel="noopener">
              YouTube ↗
            </a>
          </div>
          <div className="two">
            {AUTHORS.map((a) => (
              <div key={a.email} className="card who rv" style={{ display: "flex", gap: 12, alignItems: "center" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt="" width={48} height={48} style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 12 }} loading="lazy" />
                <div>
                  <b>{a.name}</b>
                  <a href={`mailto:${a.email}?subject=Enquiry:%203D%20Plant%20Engineering`} style={{ color: "var(--accent)", fontSize: 14 }}>
                    {a.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MobileBuyBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
