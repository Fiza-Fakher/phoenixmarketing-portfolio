import Container from "../components/Container";
import Button from "../components/Button";

function Stat({ value, label, sub }) {
  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl font-bold text-text">{value}</div>
      <div className="mt-2 font-bold text-text">{label}</div>
      <div className="mt-1 text-sm text-text-muted">{sub}</div>
    </div>
  );
}

function ServiceCard({ title, desc, icon = "◻" }) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-dark-surface p-6 transition hover:-translate-y-1 hover:bg-white/[0.05]">
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-black/40 shimmer text-brand">
        <span className="text-lg">{icon}</span>
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="mt-2 text-white/70">{desc}</p>
      <div className="mt-6 h-px w-full bg-gradient-to-r from-brand/0 via-brand/50 to-brand/0 opacity-0 group-hover:opacity-100 transition" />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-bg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,var(--color-brand)_0%,transparent_10%)] opacity-10" />
        <Container className="relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-xs font-bold tracking-widest uppercase text-text">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Digital Marketing Agency
            </div>

            <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] text-text">
              We Bring Customers,
              <br /> Not Just Content
            </h1>

            <p className="mt-6 text-lg text-text-muted">
              Smart marketing strategies that attract, engage and convert real customers. Results that matter.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/projects" variant="light" className="w-full sm:w-auto">
                View Portfolio
              </Button>
              <Button variant="outline" href="#contact" className="w-full sm:w-auto">
                Get Free Consultation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* STATS */}
      <section className="border-y border-line bg-surface">
        <Container className="py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <Stat value="250+" label="Projects Completed" sub="Successful campaigns" />
            <Stat value="98%" label="Client Satisfaction" sub="Average rating" />
            <Stat value="15+" label="Industries Served" sub="Diverse sectors" />
            <Stat value="45+" label="Team Members" sub="Expert professionals" />
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-dark-bg text-white">
        <Container className="py-20">
          <div className="text-center">
            <div className="text-xs font-bold tracking-widest uppercase text-brand">WHAT WE DO</div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold">Our Digital Marketing Services</h2>
            <p className="mt-4 text-white/60">
              Comprehensive solutions to help your business grow and succeed online
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <ServiceCard title="Web Development" desc="Custom websites and web applications built with modern technologies for optimal performance." icon="</>" />
            <ServiceCard title="SEO Optimization" desc="Strategic SEO campaigns that boost visibility and drive organic traffic to your site." icon="↗" />
            <ServiceCard title="Graphic Design" desc="Creative visual designs that capture your brand identity and engage your audience." icon="◍" />
            <ServiceCard title="Ads Campaigns" desc="Data-driven advertising strategies across Google, Meta, and other platforms." icon="◎" />
            <ServiceCard title="Branding" desc="Complete branding solutions including logo design, guidelines, and brand strategy." icon="⚡" />
            <ServiceCard title="Content Strategy" desc="Compelling content that tells your story and connects with your target audience." icon="▢" />
          </div>
        </Container>
      </section>

      {/* PORTFOLIO CTA */}
      <section id="portfolio" className="relative overflow-hidden border-t border-line bg-cream">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(244,124,32,.08),transparent_60%)]" />
        <Container className="relative py-20 text-center">
          <div className="text-xs font-bold tracking-widest uppercase text-brand">RECENT WORK</div>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-text">Check Out Our Portfolio</h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-muted">
            Explore our award-winning projects and see how we’ve helped brands achieve real results through strategic digital marketing
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/projects" variant="light">View All Projects</Button>
            <Button to="/projects" variant="outline">Learn More</Button>
          </div>

          <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-line bg-surface p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
              <Stat value="2450+" label="Leads Generated" sub="" />
              <Stat value="180+" label="Successful Projects" sub="" />
              <Stat value="45+" label="Brand Partners" sub="" />
            </div>
          </div>
        </Container>
      </section>

      {/* fake contact anchor */}
      <div id="contact" className="h-1" />
    </main>
  );
}