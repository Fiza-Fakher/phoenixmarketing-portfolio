import { useMemo, useState } from "react";
import Container from "../components/Container";
import Chip from "../components/Chip";
import CardProject from "../components/CardProject";
import { CATEGORIES, projects as allProjects } from "../constant/index";
import { motion } from "framer-motion";
export default function Projects() {
  const [category, setCategory] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("Most Recent");
  const [page, setPage] = useState(1);

  const pageSize = 6;

  const filtered = useMemo(() => {
    let list = [...allProjects];

    if (category !== "All") list = list.filter((p) => p.category === category);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          (p.subtitle ?? "").toLowerCase().includes(s)
      );
    }

    // demo sort
    if (sort === "A-Z") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "Z-A") list.sort((a, b) => b.title.localeCompare(a.title));

    return list;
  }, [category, q, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <section className="relative overflow-hidden border-b border-line bg-bg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(244,124,32,.08),transparent_55%)]" />
        <Container className="relative py-18 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-xs font-bold tracking-widest uppercase text-text">
              OUR WORK
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl font-bold text-text">Featured Projects</h1>
            <p className="mt-4 text-lg text-text-muted">
              Discover our award-winning work across web development, branding, marketing campaigns, and creative design solutions
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <div className="text-xs font-bold tracking-widest uppercase text-text-muted">
          FILTER BY CATEGORY
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              active={category === c}
              onClick={() => {
                setCategory(c);
                setPage(1);
              }}
            >
              {c}
            </Chip>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-[1fr_240px]">
          <div>
            <label className="text-sm text-text-muted">Search projects</label>
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
              <span className="text-text-muted">⌕</span>
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Find by project name or outcome..."
                className="w-full bg-transparent outline-none placeholder:text-text-muted text-text"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-text-muted">Sort by</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-line bg-surface px-4 py-3 outline-none text-text"
            >
              <option>Most Recent</option>
              <option>A-Z</option>
              <option>Z-A</option>
            </select>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((p) => (
            <CardProject key={p.id} p={p} />
          ))}
        </div>

        {/* pagination */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-xl border border-line bg-surface px-4 py-3 disabled:opacity-40 hover:border-brand text-text transition"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const n = i + 1;
            const active = n === page;
            return (
               <button
                key={n}
                onClick={() => setPage(n)}
                className={[
                  "h-11 w-11 rounded-xl border transition",
                  active
                    ? "bg-brand text-white border-brand"
                    : "border-line bg-surface text-text hover:border-brand",
                ].join(" ")}
              >
                {n}
              </button>
            );
          })}

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-xl border border-line bg-surface px-4 py-3 disabled:opacity-40 hover:border-brand text-text transition"
          >
            Next
          </button>
        </div>
      </Container>
    </motion.main>
  );
}