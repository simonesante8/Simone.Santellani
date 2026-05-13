import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  full_name: z.string().min(3, "Il nome deve avere almeno 3 caratteri"),
  email: z.string().email("Inserisci un'email valida"),
  company_name: z.string().min(1, "Inserisci il nome dell'azienda"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: "",
      email: "",
      company_name: "",
      message: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const formspreeUrl = import.meta.env.VITE_FORMSPREE_URL;
      if (!formspreeUrl) {
        throw new Error("VITE_FORMSPREE_URL non configurato");
      }
      const response = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.full_name,
          email: data.email,
          company: data.company_name,
          message: data.message ?? "",
        }),
      });
      if (!response.ok) throw new Error("Invio fallito");
      setLocation("/grazie");
    } catch {
      toast({
        title: "Errore",
        description:
          "C'è stato un problema nell'invio della richiesta. Riprova più tardi.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-transparent max-w-3xl mx-auto" data-testid="contact-form-container">
      <div className="mb-16 text-center">
        <h3 className="text-4xl md:text-5xl font-serif mb-6">Parliamo della tua visione</h3>
        <p className="text-lg text-muted-foreground">30 minuti. Nessun pitch di vendita. Solo una conversazione strategica su dove vuoi portare la tua azienda e come l'AI può servirti — non sostituirti.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <FormField
              control={form.control}
              name="full_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Nome e Cognome</FormLabel>
                  <FormControl>
                    <Input className="input-minimal" placeholder="Es. Gianpietro B." {...field} data-testid="input-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                  <FormControl>
                    <Input className="input-minimal" type="email" placeholder="nome@azienda.it" {...field} data-testid="input-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="company_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Nome Azienda</FormLabel>
                <FormControl>
                  <Input className="input-minimal" placeholder="La tua azienda" {...field} data-testid="input-company" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Messaggio</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Raccontami cosa ti preoccupa o quale processo vorresti ottimizzare..."
                    className="input-minimal min-h-[80px] resize-y pt-4"
                    {...field}
                    data-testid="input-message"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="text-center pt-8">
            <Button
              type="submit"
              size="lg"
              className="w-full md:w-auto px-16 bg-primary text-primary-foreground font-medium h-14 text-lg btn-primary-glow"
              disabled={isSubmitting}
              data-testid="btn-submit"
            >
              {isSubmitting ? "Invio in corso..." : "Invia Richiesta"}
            </Button>
            <p className="mt-6 text-sm text-muted-foreground">
              Nessuna automazione invasiva. Riceverai una risposta personale da me entro 48 ore.
            </p>
          </div>
        </form>
      </Form>
    </div>
  );
}
