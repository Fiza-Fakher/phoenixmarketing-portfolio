import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button.jsx";

export default function CardProject({ p }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-line bg-surface shadow-sm hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.08)] transition-shadow duration-300"
    >
      <div className="relative h-56 overflow-hidden bg-soft">
        <img
          src={p.image}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6">
        <div className="mb-3 inline-flex rounded-full border border-line bg-bg px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-text-muted">
          {p.category}
        </div>

        <h3 className="text-2xl font-bold text-text group-hover:text-brand transition-colors duration-300">{p.title}</h3>
        <p className="mt-2 text-text-muted line-clamp-2">{p.subtitle}</p>

        <div className="mt-6 flex items-center gap-3">
          <Button to={`/projects/${p.slug}`} variant="outline" className="flex-1">
            Details
          </Button>

          <a
            href={p.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group/eye grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl border border-line bg-bg transition-all hover:border-brand/40 hover:bg-white hover:shadow-sm"
            title="Preview live"
          >
            <span className="text-lg transition-transform group-hover/eye:scale-110">◉</span>
          </a>
        </div>

        <Link
          to={`/projects/${p.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text transition-colors"
        >
          <span className="relative">
            Open case study
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}