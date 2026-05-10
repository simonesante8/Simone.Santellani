import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSubmitContact } from "@workspace/api-client-react";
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
  message: z.string().min(10, "Il messaggio deve avere almeno 10 caratteri"),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const submitContact = useSubmitContact();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: "",
      email: "",
      company_name: "",
      message: "",
    },
  });

  function onSubmit(data: FormValues) {
    submitContact.mutate(
      { data },
      {
        onSuccess: () => {
          setLocation("/grazie");
        },
        onError: () => {
          toast({
            title: "Errore",
            description: "C'è stato un problema nell'invio della richiesta. Riprova più tardi.",
            variant: "destructive",
          });
        },
      }
    );
  }

  return (
    <div className="bg-card border border-border p-8 md:p-10 max-w-2xl mx-auto" data-testid="contact-form-container">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-serif mb-2">Una conversazione di 30 minuti per capire come l'AI può servire la tua visione, non sostituirla.</h3>
        <p className="text-muted-foreground uppercase tracking-wider text-sm font-medium">Nessun pitch. Nessuna vendita. Solo strategia.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="full_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome e Cognome</FormLabel>
                  <FormControl>
                    <Input placeholder="Es. Gianpietro B." {...field} data-testid="input-name" />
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
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="nome@azienda.it" {...field} data-testid="input-email" />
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
                <FormLabel>Nome Azienda</FormLabel>
                <FormControl>
                  <Input placeholder="La tua azienda" {...field} data-testid="input-company" />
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
                <FormLabel>Messaggio (sfida attuale)</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Raccontami cosa ti preoccupa o quale processo vorresti ottimizzare..." 
                    className="min-h-[120px] resize-y" 
                    {...field} 
                    data-testid="input-message"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="text-center pt-4">
            <Button 
              type="submit" 
              size="lg" 
              className="w-full md:w-auto px-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-14 text-lg"
              disabled={submitContact.isPending}
              data-testid="btn-submit"
            >
              {submitContact.isPending ? "Invio in corso..." : "Invia Richiesta"}
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              Risponderò entro 24/48 ore con i dettagli per il nostro confronto strategico.
            </p>
          </div>
        </form>
      </Form>
    </div>
  );
}
