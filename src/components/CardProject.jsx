import { useRef } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";

export default function CardProject({ p }) {
  const ref = useRef(null);

  function onMove(e) {
    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    const rotY = (px - 0.5) * 10;
    const rotX = (0.5 - py) * 10;

    el.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(0) rotateX(0) rotateY(0)";
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "30%");
  }

  return (
    <div className="reveal [perspective:1000px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div
        ref={ref}
        className="group relative overflow-hidden rounded-3xl border border-line bg-surface
                   shadow-[0_24px_70px_-45px_rgba(0,0,0,.15)]
                   transition-transform duration-200 will-change-transform"
        style={{ transformStyle: "preserve-3d", "--mx": "50%", "--my": "30%" }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition">
          <div
            className="absolute -inset-24"
            style={{
              background:
                "radial-gradient(circle at var(--mx) var(--my), rgba(244,124,32,.22), transparent 55%)",
            }}
          />
        </div>

        <div className="relative h-56 overflow-hidden bg-soft">
          <img
            src={p.image}
            alt={p.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.08]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.14),transparent_55%)] opacity-0 group-hover:opacity-100 transition" />
        </div>

        <div className="p-6">
          <div className="mb-3 inline-flex rounded-full border border-line bg-bg px-4 py-2 text-xs font-bold tracking-widest uppercase text-text-muted">
            {p.category}
          </div>

          <h3 className="text-2xl font-bold text-text">{p.title}</h3>
          <p className="mt-2 text-text-muted">{p.subtitle}</p>

          <div className="mt-6 flex items-center gap-3">
            <Button to={`/projects/${p.slug}`} variant="outline" className="flex-1">
              Details
            </Button>

            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group/eye grid h-12 w-12 place-items-center rounded-xl border border-line bg-bg
                         transition hover:border-[rgba(244,124,32,.35)]
                         hover:shadow-[0_18px_40px_-28px_rgba(244,124,32,.45)]"
              title="Preview live"
            >
              <span className="text-lg transition-transform group-hover/eye:scale-110">◉</span>
            </a>
          </div>

          <Link
            to={`/projects/${p.slug}`}
            className="mt-4 inline-flex items-center gap-2 text-sm text-text-muted hover:text-text transition"
          >
            <span className="relative">
              Open case study
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
            </span>
          </Link>
        </div>

        <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 rounded-full bg-brand/15 blur-xl opacity-0 group-hover:opacity-100 transition" />
      </div>
    </div>
  );
}