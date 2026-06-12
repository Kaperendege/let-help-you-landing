import { motion } from "framer-motion";
import { Mountain, Trophy, Building2, Shirt, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const programs = [
  {
    title: "Fitness Events & Adventure",
    description: "We move beyond the ordinary. From trail runs to endurance challenges, our experiences are designed to push boundaries.",
    items: ["Trail Runs & Tribe Walks", "Commitment Challenges", "Endurance Challenges", "Adventure Fitness"],
    icon: Mountain,
    cta: "Build endurance. Build grit.",
    href: "/events",
  },
  {
    title: "Sports Events & Adventure",
    description: "Structured. Disciplined. Purpose-Driven. Where discipline meets performance through timed challenges.",
    items: ["Timed Endurance Events", "Performance Training", "Fitness Challenges"],
    icon: Trophy,
    cta: "Meet performance.",
    href: "/events",
  },
  {
    title: "Corporate Wellness",
    description: "High-performing organizations are fuelled by energy, not just time. We partner with teams to build resilience through movement-based energy management.",
    items: [
      "Physical — Stamina & Resilience", 
      "Mental — Focus & Clarity", 
      "Emotional — Teamwork & Stability", 
      "Purpose — Ownership & Motivation",
      "Stronger teams. Sustainable wellness."
    ],
    icon: Building2,
    cta: "Partner with us",
    href: "/corporate-events",
  },
  {
    title: "Athleisure & Gear",
    description: "Wear the movement. Authentic. Functional. Movement-Driven. Reflecting the identity of the Tribe.",
    items: ["Performance Apparel", "Endurance Gear", "Tribe Merchandise"],
    icon: Shirt,
    cta: "Wear the movement",
    href: "/armoury",
  },
];

export function Programs() {
  return (
    <section id="programs" className="relative py-32 overflow-hidden bg-white">
      <div className="container relative z-10 px-4 mx-auto">
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-primary mb-6">Our Programmes</h2>
            <h3 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 uppercase leading-none">
              A 365-Day Movement Ecosystem
            </h3>
            <p className="text-zinc-500 text-xl max-w-2xl font-medium">
              We don't just train; we live a lifestyle of constant motion and quiet resilience.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="h-full border-none shadow-none bg-transparent flex flex-col group">
                <CardHeader className="px-0 pt-0">
                  <div className="w-16 h-16 rounded-3xl bg-zinc-50 shadow-xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                    <program.icon size={28} />
                  </div>
                  <CardTitle className="text-2xl font-black uppercase tracking-tight mb-4">{program.title}</CardTitle>
                  <CardDescription className="text-zinc-600 text-base leading-relaxed">
                    {program.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 flex-1 flex flex-col">
                  <ul className="space-y-4 mb-10 flex-1">
                    {program.items.map((item, i) => (
                      <li key={i} className="flex items-center text-sm font-bold text-zinc-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3 opacity-30" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={program.href}
                    className="inline-flex items-center text-sm font-black uppercase tracking-wider text-primary group-hover:gap-3 transition-all mt-auto"
                  >
                    {program.cta} <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}