import { motion } from "framer-motion";
import { 
  Zap, 
  Battery, 
  BarChart3, 
  Clock, 
  Users, 
  Target, 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SEO } from "../components/SEO";

export function CorporateEvents() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const metrics = [
    {
      title: "Focus-Hour Delta",
      description: "Increase in sustained, distraction-free work.",
      icon: <Target className="w-8 h-8 text-primary" />
    },
    {
      title: "Resilience Quotient",
      description: "Quantifiable reduction in fatigue and burnout signals.",
      icon: <Battery className="w-8 h-8 text-primary" />
    },
    {
      title: "Consistency Index",
      description: "Verification of habit adoption across the cohort.",
      icon: <BarChart3 className="w-8 h-8 text-primary" />
    }
  ];

  const tiers = [
    {
      title: "Pilot Program",
      description: "One team (up to 25). The 6-week proof-of-concept.",
      footer: "Ideal for testing impact."
    },
    {
      title: "Strategic Integration",
      description: "Up to 60 participants. Includes the Energy Ritual immersion.",
      footer: "Our most popular choice.",
      featured: true
    },
    {
      title: "Enterprise Infrastructure",
      description: "Organization-wide rollout. Includes KinetiQ-Fit Signature Performance Gear.",
      footer: "Complete culture shift."
    }
  ];

  return (
    <div 
      className="flex flex-col min-h-screen relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777530085161_New_Corporate_wellness_page.jpeg')" }}
    >
      <SEO 
        title="Corporate Events | Performance Solutions for Teams"
        description="Book KinetiQ-Fit for your next corporate event. We deliver high-impact performance systems that build team resilience and focus."
        keywords="corporate events Nairobi, team building performance, corporate wellness events, leadership training Kenya"
      />
      {/* Readability Overlay */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] -z-10" />

      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
          <div className="container relative z-10 px-4 mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Button size="lg" className="rounded-full px-12 py-8 text-xl font-black uppercase tracking-wider shadow-2xl hover:scale-105 transition-transform" asChild>
                <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                  Book Strategy Session
                </a>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <div className="bg-white/60 backdrop-blur-md">
          <section className="py-24">
            <div className="container px-4 mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                {metrics.map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center p-10 rounded-[2.5rem] bg-white shadow-2xl border border-slate-100 hover:scale-105 transition-transform duration-300"
                  >
                    <div className="mb-6 p-4 bg-slate-50 rounded-2xl text-primary">
                      {metric.icon}
                    </div>
                    <h4 className="text-2xl font-black mb-4 uppercase tracking-tight text-slate-900">{metric.title}</h4>
                    <p className="text-slate-700 font-medium leading-relaxed">{metric.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Investment Tiers */}
          <section className="py-24 bg-slate-900/10">
            <div className="container px-4 mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tight text-slate-900 mb-6">
                  Investment Tiers
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {tiers.map((tier, i) => (
                  <Card key={i} className={`border-none shadow-2xl rounded-[3rem] overflow-hidden flex flex-col ${tier.featured ? 'ring-4 ring-primary scale-105 z-10' : 'bg-white/80'}`}>
                    <CardHeader className={`pb-8 ${tier.featured ? 'bg-primary text-white' : 'bg-white'}`}>
                      <CardTitle className="text-2xl font-black uppercase tracking-tight mb-2">{tier.title}</CardTitle>
                      <CardDescription className={tier.featured ? 'text-white/80' : ''}>Performance Solution</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-8 bg-white/90 flex-grow flex flex-col justify-between p-10">
                      <p className="text-slate-800 text-lg leading-relaxed mb-8 font-medium">{tier.description}</p>
                      <div className="mt-auto pt-6 border-t border-slate-200 font-black text-primary uppercase text-sm flex items-center justify-between">
                        <span>{tier.footer}</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8"
            >
              Build Resilience
            </motion.h2>
            <Button size="lg" variant="secondary" className="rounded-full px-12 py-8 text-xl font-black uppercase hover:scale-105 transition-transform shadow-2xl" asChild>
               <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                  Talk to Us Today
               </a>
            </Button>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
        </section>
      </div>
    </div>
  );
}