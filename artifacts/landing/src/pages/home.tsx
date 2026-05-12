import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import heroImg from "@/assets/simone.jpg";
import portraitImg from "@/assets/portrait.png";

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
        <section className="relative py-28 md:py-36 overflow-hidden border-b border-border">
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
                  La tua azienda ha costruito decenni di know-how. L'AI non deve cancellarlo — deve amplificarlo. Ti guido in questa transizione con metodo, trasparenza ed etica.
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <button 
                    onClick={() => document.getElementById('contatto')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center justify-center bg-primary text-primary-foreground font-medium h-14 px-10 btn-primary-glow"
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
                <div className="aspect-[3/4] relative overflow-hidden border border-border group">
                  <img 
                    src={heroImg} 
                    alt="Simone Santellani" 
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* LA SFIDA (Visione) */}
        <section id="visione" className="py-28 md:py-32 bg-foreground text-background">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-sm font-sans uppercase tracking-widest text-primary mb-6">La Sfida</h2>
              <p className="text-3xl md:text-4xl font-serif leading-relaxed mb-8">
                "Hai costruito qualcosa di straordinario. I tuoi ingegneri conoscono ogni macchina, ogni processo, ogni cliente. L'AI non dovrebbe mettere a rischio questo patrimonio. Dovrebbe liberare i tuoi migliori talenti dalla burocrazia, per dare loro più tempo per innovare. Questo è la mia missione."
              </p>
            </motion.div>
          </div>
        </section>

        {/* IL METODO */}
        <section id="metodo" className="py-28 md:py-32 border-b border-border">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Il Metodo: Human-in-the-loop</h2>
              <p className="text-xl text-muted-foreground mt-2">Un percorso in tre fasi dove il controllo rimane sempre nelle tue mani.</p>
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

        {/* PILASTRI - BENTO GRID */}
        <section className="py-28 md:py-32 bg-muted/20 border-b border-border">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-4">I Pilastri del Valore</h2>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Efficienza Predittiva", desc: "Libera il tempo dei tuoi ingegneri dall'analisi manuale. L'AI elabora i dati, le tue persone prendono decisioni.", num: "01", span: "md:col-span-2 md:row-span-2 md:p-12 text-lg" },
                { title: "Capitale Umano", desc: "I tuoi collaboratori storici non vengono sostituiti — vengono potenziati. Il loro know-how diventa il cuore del sistema.", num: "02", span: "" },
                { title: "Compliance Futura", desc: "L'AI Act europeo è già realtà. Ti preparo oggi perché domani tu possa competere senza sorprese normative.", num: "03", span: "" },
                { title: "Trasparenza Totale", desc: "Niente più scatole nere. Ogni raccomandazione dell'AI è spiegabile, verificabile e revocabile dai tuoi team.", num: "04", span: "md:col-span-2" }
              ].map((card, i) => (
                <motion.div 
                  key={i}
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                  className={`relative p-8 rounded-2xl border-[1.5px] border-amber-200/40 bg-[#fdfaf5] hover:border-primary/60 transition-colors ${card.span}`}
                >
                  <span className="text-4xl md:text-6xl font-serif text-primary/20 absolute top-6 left-6">{card.num}</span>
                  <div className="relative z-10 pt-10 md:pt-14">
                    <h4 className={`font-serif font-semibold mb-4 ${card.span.includes('md:col-span-2 md:row-span-2') ? 'text-3xl' : 'text-2xl'}`}>{card.title}</h4>
                    <p className={`text-muted-foreground ${card.span.includes('md:col-span-2 md:row-span-2') ? 'text-lg max-w-2xl' : 'text-base'}`}>{card.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CHI SONO */}
        <section id="chi-sono" className="py-28 md:py-36">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="lg:col-span-5"
              >
                <div className="aspect-[3/4] overflow-hidden border-[1.5px] border-amber-200/40 rounded-2xl shadow-xl bg-[#2a2a28] group flex items-end justify-center">
                  <img 
                    src={portraitImg} 
                    alt="Simone Santellani" 
                    className="w-full h-full object-contain object-bottom grayscale group-hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
              </motion.div>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="lg:col-span-7"
              >
                <h2 className="text-sm font-sans uppercase tracking-widest text-primary mb-6 block">Chi Sono</h2>
                <p className="text-3xl md:text-4xl font-serif text-foreground mb-8 leading-snug">
                  "Credo in un'innovazione che non corre da sola, ma cammina insieme alle persone."
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Sto portando a termine il mio percorso in <strong className="font-semibold text-primary">Ingegneria Gestionale</strong>, perfezionando una specializzazione dedicata alla nuova frontiera della gestione d'impresa: l'Intelligenza Artificiale nel <strong className="font-semibold text-primary">Project Management</strong>.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-6">
                  Cresciuto in Friuli Venezia Giulia tra le eccellenze manifatturiere, ho scelto di focalizzare la mia ricerca sull'<strong className="font-semibold text-primary">Etica dell'AI</strong>, per garantire che la trasformazione digitale non sia un'imposizione tecnologica, ma un'evoluzione consapevole. Unisco la metodologia ingegneristica alla governance etica, per proteggere il valore umano e l'anima delle aziende del nostro territorio mentre le guido verso l'efficienza del futuro.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CALL STRATEGICA (Contact Form) */}
        <section id="contatto" className="py-28 md:py-36 bg-muted/50 border-t border-border">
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
