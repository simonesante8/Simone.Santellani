import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import heroImg from "@/assets/hero.png";
import avatarImg from "@/assets/avatar.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative py-24 md:py-32 overflow-hidden border-b border-border">
          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial="hidden" animate="visible" variants={staggerContainer}
                className="max-w-2xl"
              >
                <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-[1.1] mb-6">
                  Orchestro la sinergia tra l'efficienza dell'AI e l'etica del talento umano.
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
                  Guido la trasformazione digitale delle eccellenze manifatturiere verso l'Industria 5.0, proteggendo il know-how storico con l'innovazione trasparente.
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <button 
                    onClick={() => document.getElementById('contatto')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-medium h-14 px-10 transition-colors"
                    data-testid="btn-hero-cta"
                  >
                    Inizia il cambiamento
                  </button>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="aspect-[4/3] bg-muted relative overflow-hidden border border-border">
                  <img 
                    src={heroImg} 
                    alt="Human and Digital Union" 
                    className="object-cover w-full h-full mix-blend-multiply opacity-90"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 800 600"><rect fill="%23f0ece6" width="800" height="600"/><path d="M400,100 L700,500 L100,500 Z" fill="none" stroke="%233a4147" stroke-width="4"/><circle cx="400" cy="360" r="100" fill="%23cf752c" fill-opacity="0.8"/></svg>';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-background/20 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* LA SFIDA (Visione) */}
        <section id="visione" className="py-24 bg-foreground text-background">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-sm font-sans uppercase tracking-widest text-primary mb-6">La Sfida</h2>
              <p className="text-3xl md:text-4xl font-serif leading-relaxed mb-8">
                "L'innovazione non deve essere una minaccia per chi ha costruito il successo della tua azienda. Spesso l'AI viene percepita come una 'scatola nera' imperscrutabile. Il mio obiettivo è aprire quella scatola e trasformarla in uno strumento di potenziamento per le tue persone."
              </p>
            </motion.div>
          </div>
        </section>

        {/* IL METODO */}
        <section id="metodo" className="py-24 md:py-32 border-b border-border">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Il Metodo: Human-in-the-loop</h2>
              <p className="text-xl text-muted-foreground">Il controllo rimane sempre nelle mani delle persone.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Auditing Etico", desc: "Analizziamo dove l'AI può dare valore senza compromettere l'identità aziendale.", num: "01" },
                { title: "Hybrid Workflow", desc: "Progettiamo flussi di lavoro dove l'uomo rimane sempre \"nel loop\" decisionale.", num: "02" },
                { title: "UX Change Management", desc: "Rendiamo la tecnologia amichevole e trasparente per ogni livello dell'organizzazione.", num: "03" }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                  className="bg-card border border-border p-8 hover:border-primary transition-colors duration-300 relative group"
                >
                  <span className="text-5xl font-serif text-muted/50 absolute top-4 right-4 pointer-events-none group-hover:text-primary/10 transition-colors">{step.num}</span>
                  <h3 className="text-xl font-semibold mb-4 relative z-10">{step.title}</h3>
                  <p className="text-muted-foreground relative z-10">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PILASTRI */}
        <section className="py-24 bg-muted/30 border-b border-border">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Efficienza Predittiva", desc: "Risultati concreti e misurabili per il tuo business." },
                { title: "Protezione del Capitale Umano", desc: "Il benessere e la crescita del tuo team al centro." },
                { title: "Compliance Futura", desc: "Sicurezza normativa nell'era dell'AI Act europeo." },
                { title: "Trasparenza Totale", desc: "Fine della \"Black Box\". Ogni decisione è spiegabile." }
              ].map((card, i) => (
                <motion.div 
                  key={i}
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: i * 0.1 } } }}
                  className="p-6 border-l-2 border-primary/20 hover:border-primary transition-colors bg-background/50 backdrop-blur"
                >
                  <h4 className="font-serif text-lg font-semibold mb-2">{card.title}</h4>
                  <p className="text-sm text-muted-foreground">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CHI SONO */}
        <section id="chi-sono" className="py-24 md:py-32">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="lg:col-span-5"
              >
                <div className="aspect-square bg-muted overflow-hidden border border-border">
                   <img 
                    src={avatarImg} 
                    alt="Simone Santellani" 
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 400 400"><rect fill="%23e8e4db" width="400" height="400"/><circle cx="200" cy="150" r="70" fill="%233a4147"/><path d="M60,400 Q200,250 340,400 Z" fill="%233a4147"/></svg>';
                    }}
                  />
                </div>
              </motion.div>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="lg:col-span-7"
              >
                <h2 className="text-sm font-sans uppercase tracking-widest text-primary mb-4">Chi Sono</h2>
                <p className="text-3xl font-serif text-foreground mb-8 leading-snug">
                  "Parlo la lingua della produzione, comprendo la logica degli algoritmi."
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span className="text-lg">Laurea in Ingegneria Gestionale</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span className="text-lg">Radicato nel territorio manifatturiero italiano</span>
                  </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Il mio lavoro nasce dalla convinzione che la vera eccellenza del manifatturiero italiano risieda nelle persone. Unisco la mia formazione ingegneristica con una profonda competenza etica sull'Intelligenza Artificiale, per garantire che l'adozione tecnologica potenzi la tua azienda senza snaturarne l'anima.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CALL STRATEGICA (Contact Form) */}
        <section id="contatto" className="py-24 md:py-32 bg-muted/50 border-t border-border">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            >
              <ContactForm />
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
