import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";
import CardProject from "../components/CardProject";
import { projects } from "../constant";
import { motion } from "framer-motion";
function Pill({ children }) {
  return (
    <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-bold text-text-muted">
      {children}
    </span>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  const [activeShot, setActiveShot] = useState(0);

  const related = useMemo(() => {
    if (!project) return [];
    return projects
      .filter((p) => p.slug !== project.slug)
      .slice(0, 3);
  }, [project]);

  if (!project) {
    return (
      <Container className="py-20">
        <p className="text-text-muted">Project not found.</p>
        <Link to="/projects" className="mt-4 inline-block underline text-text">
          Back to projects
        </Link>
      </Container>
    );
  }

  const shot = project.gallery?.[activeShot];

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Container className="pt-8">
        <div className="text-sm text-text-muted">
          <Link className="hover:text-brand" to="/">Home</Link>
          <span className="px-2">›</span>
          <Link className="hover:text-brand" to="/projects">Portfolio</Link>
          <span className="px-2">›</span>
          <span className="text-text">Project Details</span>
        </div>
      </Container>

      <section className="mt-6 border-y border-line">
        <div className="h-[240px] sm:h-[340px] md:h-[420px] bg-surface overflow-hidden">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
        </div>
      </section>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          {/* left */}
          <div>
            <div className="inline-flex rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-text">
              {project.category}
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-text">{project.title}</h1>

            <div className="mt-10 grid gap-8">
              <div>
                <h3 className="text-xl font-bold text-text">Problem</h3>
                <p className="mt-2 text-text-muted leading-relaxed">{project.problem}</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-text">Solution</h3>
                <p className="mt-2 text-text-muted leading-relaxed">{project.solution}</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-text">Deliverables</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.deliverables?.map((d) => (
                    <div key={d} className="rounded-2xl border border-line bg-surface px-4 py-3">
                      <span className="text-brand">•</span> <span className="text-text-muted">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-text">Results</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.results?.map((r) => (
                    <div key={r.label} className="group rounded-2xl border border-line bg-surface p-5 transition hover:border-brand shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-sm text-text-muted">{r.label}</div>
                          <div className="mt-1 text-2xl font-bold text-text">{r.value}</div>
                          <div className="mt-2 text-xs text-text-muted">{r.delta}</div>
                        </div>
                        <div className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-bg opacity-70 group-hover:opacity-100 transition group-hover:border-brand group-hover:text-brand">
                          ↗
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-text">Project Gallery</h3>

                <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-surface">
                  {shot?.img ? (
                    <img src={shot.img} alt={shot.label} className="h-[280px] sm:h-[360px] w-full object-cover" />
                  ) : (
                    <div className="h-[280px] sm:h-[360px] w-full shimmer" />
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  {project.gallery?.map((g, idx) => {
                    const active = idx === activeShot;
                    return (
                      <button
                        key={g.label}
                        onClick={() => setActiveShot(idx)}
                        className={[
                          "rounded-2xl border px-4 py-2 text-sm font-bold transition",
                          active
                            ? "bg-brand text-white border-brand"
                            : "border-line bg-surface text-text hover:border-brand",
                        ].join(" ")}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* right info card */}
          <aside className="h-fit rounded-3xl border border-line bg-surface p-6 shadow-sm">
            <div className="text-xs font-bold text-text-muted">CLIENT</div>
            <div className="mt-1 font-bold text-text">{project.client ?? "—"}</div>

            <div className="mt-5 text-xs font-bold text-text-muted">INDUSTRY</div>
            <div className="mt-1 font-bold text-text">{project.industry ?? "—"}</div>

            <div className="mt-5 text-xs font-bold text-text-muted">TIMELINE</div>
            <div className="mt-1 font-bold text-text">{project.timeline ?? "—"}</div>

            <div className="mt-5 text-xs font-bold text-text-muted">SERVICES</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(project.services ?? []).map((s) => <Pill key={s}>{s}</Pill>)}
            </div>

            <div className="mt-5 text-xs font-bold text-text-muted">TOOLS & TECH</div>
            <div className="mt-2 text-sm text-text-muted leading-relaxed">
              {(project.tools ?? []).join(", ")}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="light" href={project.liveUrl}>Preview</Button>
              <Button variant="outline" to="/projects">All Projects</Button>
            </div>
          </aside>
        </div>

        {/* Related */}
        <div className="mt-16 border-t border-line pt-12">
          <h2 className="text-3xl font-bold text-text">Related Projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((p) => <CardProject key={p.id} p={p} />)}
          </div>
        </div>

        {/* CTA bottom */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_50%_20%,rgba(244,124,32,.08),transparent_60%)] bg-cream p-10 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-text">Want similar results?</h3>
          <p className="mt-3 text-text-muted">Let’s discuss your project and create something amazing together</p>
          <div className="mt-8 flex justify-center">
           <Button
  variant="light"
  href="https://phoenixmarketingsolution.uk/contact"
  target="_blank"
>
  Get a Quote
</Button>
          </div>
        </div>

        <div id="contact" className="h-1" />
      </Container>
    </motion.main>
  );
}