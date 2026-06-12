import { Armoury } from "./Armoury";
import { SEO } from "../components/SEO";

export function Shop() {
  return (
    <>
      <SEO 
        title="Shop | KinetiQ-Fit Official Gear"
        description="Browse the full collection of KinetiQ-Fit athleisure and performance gear. Authentic, functional, and movement-driven apparel for the tribe."
        keywords="fitness shop Nairobi, workout clothes Kenya, KinetiQ-Fit gear, athletic apparel Africa"
      />
      <Armoury arrivalLimit={8} />
    </>
  );
}