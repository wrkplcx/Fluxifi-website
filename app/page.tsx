import { Hero } from "@/components/home/hero"
import { WhoItsFor } from "@/components/home/who-its-for"
import { Problem } from "@/components/home/problem"
import { WhatWeDo } from "@/components/home/what-we-do"
import { Proof } from "@/components/home/proof"
import { HowWeWork } from "@/components/home/how-we-work"
import { Offer } from "@/components/home/offer"
import { Faq } from "@/components/home/faq"
import { Close } from "@/components/home/close"

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoItsFor />
      <Problem />
      <WhatWeDo />
      <Proof />
      <HowWeWork />
      <Offer />
      <Faq />
      <Close />
    </>
  )
}
