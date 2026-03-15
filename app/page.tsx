import { Hero } from "@/components/sections/Hero";
import { ValueProposition } from "@/components/sections/ValueProposition";
import { Impact } from "@/components/sections/Impact";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <ValueProposition />
      <Impact />
      <ServicesOverview />
      <CTA />
    </main>
  );
}
