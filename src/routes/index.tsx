import { useEffect, useRef, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";

import flow from "@/assets/portrait-flow.png";
import suit from "@/assets/portrait-suit.png";
import chair from "@/assets/portrait-chair.png";
import golden from "@/assets/portrait-golden.png";
import mono from "@/assets/portrait-mono.png";
import end from "@/assets/portrait-end.png";
import resume from "@/assets/resume.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaishakh T — AI/ML & Backend Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Vaishakh T, an AI/ML and backend engineer in Bengaluru building NLP pipelines with DistilBERT and production APIs with NestJS, PostgreSQL and Prisma.",
      },
      { property: "og:title", content: "Vaishakh T — AI/ML & Backend Engineer" },
      {
        property: "og:description",
        content:
          "NLP model development, transformer pipelines and production backend engineering. 93% accuracy sarcasm & emotion detection system.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("reveal-in");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const skills = [
  ["Languages", "Python · TypeScript · JavaScript · SQL · HTML/CSS"],
  ["AI / ML", "NLP · Deep Learning · Transformers · Transfer Learning"],
  ["Frameworks", "PyTorch · Hugging Face · scikit-learn · NestJS · Next.js · React"],
  ["Backend", "REST APIs · PostgreSQL · Prisma ORM · JWT · Refresh Tokens · RBAC"],
  ["Tooling", "Git · GitHub · Swagger · Streamlit · Colab · Agile Scrum"],
];

const experience = [
  {
    role: "AI/ML Engineer Trainee",
    org: "Electrobtech Innovations Pvt. Ltd.",
    meta: "AI + Backend Developer · VOC Technical Academy · Bengaluru",
    period: "Jun 2026 — Present",
    points: [
      "Develop employee-facing backend modules with NestJS, TypeScript, PostgreSQL and Prisma ORM on an active client project.",
      "Implemented REST APIs for registration, JWT auth, refresh-token rotation, RBAC and profile data across education, experience, skills and certifications.",
      "Integrated Next.js and React workflows with persistent APIs, replacing mock data with database-backed create, update and delete flows.",
      "Ship through two-week Agile sprints with Git/GitHub review, API testing and daily stand-ups.",
    ],
  },
  {
    role: "AI/ML Engineer Intern",
    org: "TCS iON — Tata Consultancy Services",
    meta: "NLP & Deep Learning · Remote",
    period: "Dec 2025 — Apr 2026",
    points: [
      "Built two fine-tuned DistilBERT models in a two-stage pipeline for sarcasm detection and six-category emotion classification at 93% evaluation accuracy.",
      "Preprocessed and balanced Kaggle datasets through cleaning, deduplication and tokenization with Hugging Face Transformers.",
      "Evaluated with accuracy, precision, recall and F1, then deployed real-time predictions via a Streamlit application.",
    ],
  },
];

const projects = [
  {
    no: "01",
    title: "VOC Technical Academy Employee Platform",
    tag: "AI + Backend Development · 2026",
    body: "Modular employee onboarding and profile workflows with validation, secure authentication, database persistence and full frontend API integration.",
    image: chair,
  },
  {
    no: "02",
    title: "Sarcasm & Emotion Detection System",
    tag: "NLP / DistilBERT · 2026",
    body: "A two-stage transformer pipeline deployed as an interactive Streamlit application for real-time text analysis, reaching 93% evaluation accuracy.",
    image: mono,
  },
  {
    no: "03",
    title: "AI-Driven Disease Diagnostics System",
    tag: "Python / Machine Learning · 2025",
    body: "An ML model classifying diseases from symptom inputs, validated with boundary conditions, negative tests and edge-case scenarios.",
    image: golden,
  },
];

function Portfolio() {
  return (
    <main className="overflow-x-hidden bg-background">
      {/* HERO */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img
            src={suit}
            alt="Vaishakh T standing in a deep red double-breasted suit"
            className="h-full w-full object-cover object-[62%_20%] opacity-70 contrast-110 saturate-[0.9] sm:object-[70%_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in oklab, var(--background) 55%, transparent) 0%, color-mix(in oklab, var(--background) 30%, transparent) 40%, var(--background) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, var(--background) 0%, color-mix(in oklab, var(--background) 45%, transparent) 45%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-10 sm:px-10">
          <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 animate-cine-rise">
            <span className="truncate text-eyebrow">Vaishakh T — Portfolio</span>
            <span className="shrink-0 text-eyebrow">Bengaluru, IN</span>
          </header>

          <div className="max-w-2xl pb-16">
            <p
              className="text-eyebrow animate-cine-rise"
              style={{ animationDelay: "150ms" }}
            >
              AI/ML Engineer · Backend Developer
            </p>
            <h1
              className="mt-6 font-display text-[clamp(3rem,12vw,7.5rem)] leading-[0.86] tracking-tight animate-cine-rise"
              style={{ animationDelay: "260ms" }}
            >
              Vaishakh
              <span className="block italic text-primary">T</span>
            </h1>
            <p
              className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground animate-cine-rise sm:text-lg"
              style={{ animationDelay: "400ms" }}
            >
              I build language models that read intent and backends that hold up in
              production — transformer pipelines, typed APIs and auth systems that ship.
            </p>
            <div
              className="mt-10 flex flex-wrap gap-3 animate-cine-rise"
              style={{ animationDelay: "520ms" }}
            >
              <a
                href="#work"
                className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                View selected work
              </a>
              <a
                href={resume}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Download résumé
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border/60 py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl italic text-muted-foreground/60 sm:text-3xl">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              <span>DistilBERT</span>
              <span className="text-primary">·</span>
              <span>NestJS</span>
              <span className="text-primary">·</span>
              <span>PyTorch</span>
              <span className="text-primary">·</span>
              <span>Prisma</span>
              <span className="text-primary">·</span>
              <span>PostgreSQL</span>
              <span className="text-primary">·</span>
              <span>Hugging Face</span>
              <span className="text-primary">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-36">
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <Reveal>
            <div className="cine-frame rounded-sm">
              <img
                src={flow}
                alt="Portrait of Vaishakh T in golden hour light"
                className="edge-blend h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-center">
            <Reveal delay={80}>
              <p className="text-eyebrow">01 — The premise</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02]">
                From dataset to deployed <span className="italic text-primary">API</span>.
              </h2>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                I'm an AI/ML engineer with hands-on experience in NLP model development,
                machine-learning deployment and production backend engineering. I built a
                two-stage sarcasm and emotion detection pipeline on two fine-tuned
                DistilBERT models that reached 93% evaluation accuracy.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Today I contribute to an active client project as an AI and backend
                developer across Python, NestJS, TypeScript, PostgreSQL, Prisma ORM and
                REST APIs — comfortable everywhere from preprocessing and training through
                authentication and frontend integration.
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3">
                {[
                  ["93%", "Model accuracy"],
                  ["2", "Fine-tuned transformers"],
                  ["2026", "BCA, Yenepoya Univ."],
                ].map(([k, v]) => (
                  <div key={v}>
                    <dt className="font-display text-3xl text-primary">{k}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
          <Reveal>
            <p className="text-eyebrow">02 — Selected work</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02]">
              Things I've <span className="italic text-primary">shipped</span>.
            </h2>
          </Reveal>

          <div className="mt-16 space-y-20">
            {projects.map((p, i) => (
              <Reveal key={p.no} delay={i * 60}>
                <article
                  className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                    i % 2 ? "md:[&>figure]:order-2" : ""
                  }`}
                >
                  <figure className="cine-frame aspect-[4/3] rounded-sm">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="edge-blend h-full w-full object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
                      loading="lazy"
                    />
                  </figure>
                  <div className="min-w-0">
                    <span className="font-mono text-sm text-primary">{p.no}</span>
                    <h3 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-eyebrow">{p.tag}</p>
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
          <Reveal>
            <p className="text-eyebrow">03 — Experience</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02]">
              The <span className="italic text-primary">timeline</span>.
            </h2>
          </Reveal>

          <div className="mt-16 space-y-14">
            {experience.map((e, i) => (
              <Reveal key={e.role} delay={i * 60}>
                <div className="grid gap-6 border-t border-border pt-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-primary">{e.period}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{e.meta}</p>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl leading-tight">{e.role}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{e.org}</p>
                    <ul className="mt-5 space-y-3">
                      {e.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 h-px w-4 shrink-0 bg-primary" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS + EDUCATION */}
      <section className="border-t border-border/60">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 sm:px-10 sm:py-32 md:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="text-eyebrow">04 — Toolkit</p>
            <div className="mt-10 space-y-6">
              {skills.map(([k, v]) => (
                <div key={k} className="border-t border-border pt-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-primary">
                    {k}
                  </p>
                  <p className="mt-2 text-base text-muted-foreground">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-eyebrow">05 — Credentials</p>
            <div className="mt-10 space-y-8">
              <div className="border-t border-border pt-4">
                <h3 className="font-display text-xl">Bachelor of Computer Applications</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Yenepoya (Deemed to be University), Bengaluru — expected 2026
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  AI, Cloud Computing & DevOps. Coursework in machine learning, NLP, cloud
                  computing, data structures, databases and software engineering.
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <h3 className="font-display text-xl">Certifications</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>TCS Cloud Development Certificate — Tata Consultancy Services, 2025</li>
                  <li>Cloud Infrastructure Workshop — Yenepoya University, 2025</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="relative border-t border-border/60">
        <div className="absolute inset-0">
          <img
            src={end}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-20 grayscale"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, var(--background) 0%, color-mix(in oklab, var(--background) 78%, transparent) 50%, var(--background) 100%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-28 sm:px-10 sm:py-40">
          <Reveal>
            <p className="text-eyebrow">06 — End credits</p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95]">
              Let's build <span className="italic text-primary">something</span>.
            </h2>
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <a
                href="mailto:tvaishakh917@gmail.com"
                className="text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                tvaishakh917@gmail.com
              </a>
              <a
                href="tel:+919778534143"
                className="text-muted-foreground hover:text-primary"
              >
                +91 97785 34143
              </a>
              <a
                href="https://linkedin.com/in/vaishakh-t"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/VaishakhIN"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                GitHub
              </a>
            </div>
            <p className="mt-20 text-eyebrow">© {new Date().getFullYear()} Vaishakh T</p>
          </Reveal>
        </div>
      </footer>
    </main>
  );
}
