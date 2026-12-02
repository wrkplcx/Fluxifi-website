"use client"

import * as AccordionPrimitive from "@radix-ui/react-accordion"

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className="border-t border-[#2A2A2A]">
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.q} value={item.q} className="border-b border-[#2A2A2A]">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 py-7 text-left text-[clamp(20px,1.6vw,26px)] font-bold tracking-[-0.02em] text-white transition-colors duration-300 hover:text-[#F4A023] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              {item.q}
              <span
                aria-hidden="true"
                className="relative h-4 w-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-4 before:bg-current after:absolute after:top-0 after:left-1/2 after:h-4 after:w-px after:bg-current after:transition-transform after:duration-500 group-data-[state=open]:after:scale-y-0"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-[640px] pb-8 text-lg leading-relaxed text-[#8C8C8C]">{item.a}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  )
}
