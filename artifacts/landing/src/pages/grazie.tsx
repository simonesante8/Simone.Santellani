import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function Grazie() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-24">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-full mx-auto mb-8 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6" data-testid="grazie-title">
            Grazie per aver richiesto una sessione strategica.
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed" data-testid="grazie-desc">
            Entro 24/48h riceverai i dettagli per il nostro confronto strategico. La tua richiesta è in mani sicure.
          </p>
          
          <Link href="/">
            <Button size="lg" className="px-8 bg-foreground text-background hover:bg-foreground/90 h-12" data-testid="btn-back-home">
              Torna alla Home
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
