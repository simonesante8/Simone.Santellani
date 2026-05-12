import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-background/90 backdrop-blur-md border-b border-primary/30' : 'bg-background/60 backdrop-blur border-b border-border/20'}`}>
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="font-serif text-lg font-semibold tracking-tight hover:text-primary transition-colors">
          Simone Santellani <span className="text-muted-foreground font-sans text-sm font-normal hidden md:inline ml-2">| Ethical AI Project Manager</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('visione')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-visione">Visione</button>
          <button onClick={() => scrollTo('metodo')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-metodo">Metodo</button>
          <button onClick={() => scrollTo('chi-sono')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-chisono">Chi Sono</button>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/simone-santellani"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn di Simone Santellani"
            data-testid="link-linkedin-nav"
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <Button onClick={() => scrollTo('contatto')} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors btn-primary-glow" data-testid="btn-nav-contact">
            Prenota Call Strategica
          </Button>
        </div>
      </div>
    </header>
  );
}
