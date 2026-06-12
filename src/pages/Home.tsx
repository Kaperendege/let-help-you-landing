import { Hero } from "../components/Hero";
import { Philosophy } from "../components/Philosophy";
import { Programs } from "../components/Programs";
import { Gear } from "../components/Gear";
import { Events } from "../components/Events";
import { Contact } from "../components/Contact";
import { SEO } from "../components/SEO";

export function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-white">
      <SEO 
        title="KinetiQ-Fit | Elite Movement & Performance"
        description="Welcome to KinetiQ-Fit, Africa's leading movement and wellness community. We build people through discipline, endurance, and purposeful movement."
        keywords="KinetiQ-Fit, elite movement, functional fitness, performance systems, Nairobi fitness, African movement culture"
      />
      <Hero />
      <Philosophy />
      <Programs />
      <Gear />
      <Events />
      <Contact />
    </main>
  );
}