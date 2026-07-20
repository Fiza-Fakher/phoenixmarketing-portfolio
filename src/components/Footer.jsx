import Container from "../components/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-bg py-10">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/60">
        <p>© {new Date().getFullYear()} Agency Portfolio</p>
        
      </Container>
    </footer>
  );
}