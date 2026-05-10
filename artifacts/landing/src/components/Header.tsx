import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Header() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="font-serif text-lg font-semibold tracking-tight hover:text-primary transition-colors">
          Simone Santellani <span className="text-muted-foreground font-sans text-sm font-normal hidden md:inline ml-2">| Ethical AI Project Manager</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('visione')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-visione">Visione</button>
          <button onClick={() => scrollTo('metodo')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-metodo">Metodo</button>
          <button onClick={() => scrollTo('chi-sono')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-chisono">Chi Sono</button>
        </nav>
        <Button onClick={() => scrollTo('contatto')} className="bg-foreground text-background hover:bg-primary transition-colors" data-testid="btn-nav-contact">
          Prenota Call Strategica
        </Button>
      </div>
    </header>
  );
}
