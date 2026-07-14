import { zodResolver } from "@hookform/resolvers/zod";
import { m } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { SERVICES } from "@/data/services";
import { COMPANY, whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";

const BUDGETS = [
  "Under ₹50k / month",
  "₹50k – ₹1.5L / month",
  "₹1.5L – ₹5L / month",
  "₹5L+ / month",
  "Not sure yet",
] as const;

const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(15, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Tell us a little about your goals (10+ characters)"),
});

type InquiryValues = z.infer<typeof inquirySchema>;

const inputClass =
  "w-full rounded-xl border border-input bg-secondary/60 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none";

function buildMessage(values: InquiryValues): string {
  return [
    "New enquiry — GP Mercatus website",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Service: ${values.service}`,
    `Monthly budget: ${values.budget}`,
    `Goals: ${values.message}`,
  ].join("\n");
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState<InquiryValues | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: "", email: "", phone: "", service: "", budget: "", message: "" },
  });

  if (submitted) {
    const body = buildMessage(submitted);
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full flex-col items-start justify-center rounded-2xl border border-primary/30 bg-card p-8 md:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
          <CheckCircle2 className="h-7 w-7 text-primary" aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold">
          Thanks, {submitted.name.split(" ")[0]} — your enquiry is ready.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Send it through the channel you prefer — the team will pick it up from there.
        </p>
        <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(body)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Send via WhatsApp
          </a>
          <a
            href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Enquiry — " + submitted.service)}&body=${encodeURIComponent(body)}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Send via Email
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
        >
          Edit my enquiry
        </button>
      </m.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit((values) => setSubmitted(values))}
      className="rounded-2xl border border-border bg-card p-6 md:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Your name
          </label>
          <input id="cf-name" placeholder="Aarav Sharma" className={inputClass} {...register("name")} />
          {errors.name ? <p className="mt-1 text-xs text-destructive">{errors.name.message}</p> : null}
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Phone / WhatsApp
          </label>
          <input id="cf-phone" placeholder="+91 98xxxxxx00" className={inputClass} {...register("phone")} />
          {errors.phone ? <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p> : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Work email
        </label>
        <input id="cf-email" type="email" placeholder="you@company.com" className={inputClass} {...register("email")} />
        {errors.email ? <p className="mt-1 text-xs text-destructive">{errors.email.message}</p> : null}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-service" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Service needed
          </label>
          <select id="cf-service" className={cn(inputClass, "appearance-none")} defaultValue="" {...register("service")}>
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
          {errors.service ? <p className="mt-1 text-xs text-destructive">{errors.service.message}</p> : null}
        </div>
        <div>
          <label htmlFor="cf-budget" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Monthly budget
          </label>
          <select id="cf-budget" className={cn(inputClass, "appearance-none")} defaultValue="" {...register("budget")}>
            <option value="" disabled>
              Select a range
            </option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {errors.budget ? <p className="mt-1 text-xs text-destructive">{errors.budget.message}</p> : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
          About your goals
        </label>
        <textarea
          id="cf-message"
          rows={4}
          placeholder="What are you marketing, and what should it achieve?"
          className={cn(inputClass, "resize-none")}
          {...register("message")}
        />
        {errors.message ? <p className="mt-1 text-xs text-destructive">{errors.message.message}</p> : null}
      </div>

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-all duration-300 hover:shadow-[0_16px_40px_-12px_hsl(49_100%_51%/0.5)] active:scale-[0.98]"
      >
        Request Free Consultation
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        No spam, no obligations — just a conversation about your goals.
      </p>
    </form>
  );
}
