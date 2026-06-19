"use client";

import { motion } from "framer-motion";

import { faqs } from "@/data/store";

import { SectionHeading } from "../shared/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

export function FaqSection() {
  return (
    <section className="container mt-20">
      <SectionHeading
        eyebrow="FAQ"
        title="Helpful answers that remove hesitation"
        description="Everything here is built to reduce back-and-forth and help customers move confidently into the WhatsApp order flow."
        align="center"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="mx-auto mt-10 max-w-3xl"
      >
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}

