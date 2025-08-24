import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getTranslations } from '@/lib/translations';

interface FAQSectionProps {
  locale: string;
}

export function FAQSection({ locale }: FAQSectionProps) {
  const t = getTranslations(locale);

  const faqs = [
    {
      question: t.faq.items.howItWorks.question,
      answer: t.faq.items.howItWorks.answer,
    },
    {
      question: t.faq.items.credits.question,
      answer: t.faq.items.credits.answer,
    },
    {
      question: t.faq.items.languages.question,
      answer: t.faq.items.languages.answer,
    },
    {
      question: t.faq.items.platforms.question,
      answer: t.faq.items.platforms.answer,
    },
    {
      question: t.faq.items.customization.question,
      answer: t.faq.items.customization.answer,
    },
    {
      question: t.faq.items.support.question,
      answer: t.faq.items.support.answer,
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            {t.faq.title}
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-slate-800 border-slate-700 rounded-lg px-6"
              >
                <AccordionTrigger className="text-white hover:text-primary text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-300">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}