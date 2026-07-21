import Container from "../components/Container";
import Button from "../components/Button";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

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
    <motion.div 
      whileHover={{ y: -8 }}
      className="group rounded-3xl border border-line bg-white p-8 shadow-sm transition-shadow hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.08)]"
    >
      <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:border-transparent">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-2xl font-bold text-text">{title}</h3>
      <p className="mt-3 text-text-muted leading-relaxed">{desc}</p>
      <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-brand/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="bg-bg">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,124,32,.08),transparent_70%)] opacity-80" />
        <Container className="relative py-20 sm:py-32">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-xs font-bold tracking-widest uppercase text-text">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />
              Digital Marketing Agency
            </div>

            <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] text-text">
              We Bring Customers,
              <br /> Not Just Content
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
              Smart marketing strategies that attract, engage and convert real customers. Results that matter.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/projects" variant="light" className="w-full sm:w-auto">
                View Portfolio
              </Button>
              <Button variant="outline" href="https://phoenixmarketingsolution.uk/contact" className="w-full sm:w-auto">
                Get Free Consultation
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* STATS */}
      <section className="border-y border-line bg-surface">
        <Container className="py-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-10"
          >
            {[
              { value: "250+", label: "Projects Completed", sub: "Successful campaigns" },
              { value: "98%", label: "Client Satisfaction", sub: "Average rating" },
              { value: "15+", label: "Industries Served", sub: "Diverse sectors" },
              { value: "45+", label: "Team Members", sub: "Expert professionals" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Stat {...stat} />
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-soft">
        <Container className="py-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="text-xs font-bold tracking-widest uppercase text-brand">WHAT WE DO</div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-text">Our Digital Marketing Services</h2>
            <p className="mt-4 text-lg text-text-muted">
              Comprehensive solutions to help your business grow and succeed online with modern strategies
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="mt-16 grid gap-6 md:grid-cols-3"
          >
            <motion.div variants={fadeUp}><ServiceCard title="Web Development" desc="Custom websites and web applications built with modern technologies for optimal performance." icon="</>" /></motion.div>
            <motion.div variants={fadeUp}><ServiceCard title="SEO Optimization" desc="Strategic SEO campaigns that boost visibility and drive organic traffic to your site." icon="↗" /></motion.div>
            <motion.div variants={fadeUp}><ServiceCard title="Graphic Design" desc="Creative visual designs that capture your brand identity and engage your audience." icon="◍" /></motion.div>
            <motion.div variants={fadeUp}><ServiceCard title="Ads Campaigns" desc="Data-driven advertising strategies across Google, Meta, and other platforms." icon="◎" /></motion.div>
            <motion.div variants={fadeUp}><ServiceCard title="Branding" desc="Complete branding solutions including logo design, guidelines, and brand strategy." icon="⚡" /></motion.div>
            <motion.div variants={fadeUp}><ServiceCard title="Content Strategy" desc="Compelling content that tells your story and connects with your target audience." icon="▢" /></motion.div>
          </motion.div>
        </Container>
      </section>

      {/* PORTFOLIO CTA */}
      <section id="portfolio" className="relative overflow-hidden border-t border-line bg-cream">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(244,124,32,.06),transparent_60%)]" />
        <Container className="relative py-24 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <div className="text-xs font-bold tracking-widest uppercase text-brand">RECENT WORK</div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-text">Check Out Our Portfolio</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
              Explore our award-winning projects and see how we’ve helped brands achieve real results through strategic digital marketing
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/projects" variant="light">View All Projects</Button>
              <Button to="/projects" variant="outline">Learn More</Button>
            </div>

            <div className="mx-auto mt-16 max-w-4xl rounded-3xl border border-line bg-white p-10 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                <Stat value="2450+" label="Leads Generated" sub="" />
                <Stat value="180+" label="Successful Projects" sub="" />
                <Stat value="45+" label="Brand Partners" sub="" />
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* fake contact anchor */}
      <div id="contact" className="h-1" />
    </main>
  );
}