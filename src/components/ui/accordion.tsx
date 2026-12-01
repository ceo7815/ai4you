"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * 3.5: one question open at a time, height animated 0.35s ease-out-soft.
 * Answers stay in the HTML when closed (SEO, FAQPage schema).
 */
export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <ul className="p-faq" data-stagger>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btn = `${base}-b${i}`;
        const panel = `${base}-p${i}`;
        return (
          <li key={item.q} data-reveal className="p-faq-item" data-open={isOpen || undefined}>
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="p-faq-q"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className="p-faq-ico"
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={btn}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-[350ms] ease-out-soft",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="p-faq-a">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
