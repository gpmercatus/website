import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Faq } from "@/data/faqs";

export function FaqList({ items, idPrefix = "faq" }: { items: Faq[]; idPrefix?: string }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((faq, i) => (
        <AccordionItem
          key={faq.q}
          value={`${idPrefix}-${i}`}
          className="border-border/80 data-[state=open]:border-primary/30"
        >
          <AccordionTrigger className="gap-4 py-5 text-left font-display text-base font-semibold hover:text-primary hover:no-underline md:text-lg">
            {faq.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-[15px] leading-relaxed text-muted-foreground">
            {faq.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
