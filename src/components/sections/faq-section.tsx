import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  items: { question: string; answer: string }[];
}

/**
 * FAQ Section — Accordion-based frequently asked questions block.
 * Uses SectionHeading for consistent typography and brand colors.
 *
 * Usage:
 *   <FaqSection
 *     title="Frequently Asked Questions"
 *     items={[{ question: "...", answer: "..." }]}
 *   />
 */
export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle,
  items,
}: FaqSectionProps) {
  return (
    <section className="section-padding">
      <Container size="md">
        <SectionHeading
          title={title}
          subtitle={subtitle}
          align="center"
        />
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-b last:border-b-0"
            >
              <AccordionTrigger className="text-left text-base font-medium hover:text-brand-600 hover:no-underline py-5">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
