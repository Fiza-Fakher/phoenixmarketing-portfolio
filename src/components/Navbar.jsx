import Container from "./Container";
import Button from "../components/Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a href="/" className="font-bold tracking-wide text-text">Agency</a>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-text-muted">
          <a href="/#services" className="hover:text-brand transition">Services</a>
          <a href="/#portfolio" className="hover:text-brand transition">Portfolio</a>
        </nav>
        <Button variant="outline" to="/projects">View Portfolio</Button>
      </Container>
    </header>
  );
}