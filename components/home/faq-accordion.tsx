"use client"

import * as Accordion from "@radix-ui/react-accordion"

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion.Root type="multiple" className="border-t border-border">
      {items.map((item) => (
        <Accordion.Item key={item.q} value={item.q} className="border-b border-border">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-baseline justify-between gap-6 py-6 text-left text-[22px] leading-snug font-medium tracking-[-0.015em] lg:py-8 lg:text-[24px]">
              {item.q}
              <span
                aria-hidden="true"
                className="font-mono text-2xl leading-none text-muted-foreground transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-foreground group-data-[state=open]:rotate-45 group-data-[state=open]:text-primary"
              >
                +
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="faq-content overflow-hidden">
            <p className="t-body pb-8 text-muted-foreground">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
