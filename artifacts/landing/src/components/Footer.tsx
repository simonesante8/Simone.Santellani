import { Link } from "wouter";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-foreground text-background py-12 border-t border-muted-foreground/20">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link href="/" className="font-serif text-xl font-bold tracking-tight text-white">
            Simone Santellani
          </Link>
          <p className="text-sm text-muted-foreground">Ethical AI Project Manager</p>
        </div>
        <div className="text-sm text-muted-foreground text-center md:text-right">
          &copy; {year} Simone Santellani. Tutti i diritti riservati. <br className="md:hidden" />
          <a href="https://www.linkedin.com/in/simone-santellani" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors ml-0 md:ml-4" data-testid="link-linkedin">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
