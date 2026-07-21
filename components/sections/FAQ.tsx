"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data/content";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * FAQ section: an accessible accordion. One item open at a time. Keyboard
 * users toggle each item via the button; the plus icon rotates to a cross
 * when open. Items are numbered for an editorial feel.
 */
export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <Section id="faq" aria-labelledby="faq-title" tone="raised">
      <SectionHeading
        eyebrow="Good to know"
        title="Frequently asked questions"
        description="Everything you might want to know before your first visit. Still unsure? Give us a call."
      />

      <div className="mx-auto mt-14 max-w-3xl">
        {faqs.map((faq, i) => {
          const isOpen = openId === faq.id;
          const panelId = `faq-panel-${faq.id}`;
          const buttonId = `faq-button-${faq.id}`;

          return (
            <motion.div
              key={faq.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className={cn(
                "border-b border-border/70 transition-colors",
                isOpen && "bg-white/[0.02]",
              )}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="group flex w-full items-center gap-5 px-2 py-6 text-left sm:px-4"
                >
                  <span className="font-display text-sm text-accent/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-xl">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "rotate-45 border-accent bg-accent text-accent-foreground"
                        : "border-border text-accent group-hover:border-accent/60",
                    )}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    key="content"
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-2 pb-7 pl-12 text-base leading-relaxed text-muted-foreground sm:pl-[3.25rem]">
                      {faq.answer}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
