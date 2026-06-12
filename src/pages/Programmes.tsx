import { motion } from "framer-motion";
import { Mountain, Trophy, Building2, Shirt, CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";

export function Programmes() {
  const programmeData = [
    {
      title: "Fitness Events & Adventure",
      icon: <Mountain className="w-6 h-6 text-primary" />,
      description: "We move beyond the ordinary. From trail runs to endurance challenges, our experiences are designed to push boundaries and build resilience.",
      offerings: [
        "Trail Runs & Tribe Walks",
        "Commitment Challenges",
        "Endurance Challenges",
        "Adventure Fitness"
      ],
      cta: "Build endurance. Build grit.",
      href: "/events"
    },
    {
      title: "Sports Events & Adventure",
      icon: <Trophy className="w-6 h-6 text-primary" />,
      description: "Structured. Disciplined. Purpose-Driven. This is where discipline meets performance through timed challenges and athletic development.",
      offerings: [
        "Timed Endurance Events",
        "Performance Training",
        "Fitness Challenges"
      ],
      cta: "Performance driven focus.",
      href: "/events"
    },
    {
      title: "Corporate Wellness",
      icon: <Building2 className="w-6 h-6 text-primary" />,
      description: "Energy Management for High-Performance Teams. High-performing organizations are fuelled by energy, not just time.",
      offerings: [
        "Physical — Stamina",
        "Mental — Focus & Clarity",
        "Emotional — Teamwork",
        "Purpose — Ownership"
      ],
      cta: "Partner with us today",
      href: "/corporate-events"
    },
    {
      title: "Athleisure & Gear",
      icon: <Shirt className="w-6 h-6 text-primary" />,
      description: "Wear the movement. Authentic. Functional. Movement-Driven. Our gear reflects the identity of the KINETIQ-FIT community.",
      offerings: [
        "Performance Apparel",
        "Endurance Gear",
        "Tribe Merchandise"
      ],
      cta: "Wear the Movement",
      href: "/armoury"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <SEO 
        title="Our Programmes | Movement Experiences"
        description="Explore KinetiQ-Fit programmes: Fitness Adventure, Sports Endurance, Corporate Wellness, and Official Athleisure. Designed to build resilience and grit."
        keywords="fitness programs Nairobi, endurance training, corporate wellness Kenya, athletic gear, movement experiences"
      />
      {/* Hero Banner Section - Resized for full visibility */}
      <section className="relative bg-black overflow-hidden pt-20">
        <div className="w-full">
          <motion.img 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778234122774_Our_programmes_bannaer_Finale.jpeg"
            alt="KINETIQ-FIT Programmes and movement experiences banner"
            className="w-full h-auto block"
          />
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
        >
          <ChevronDown className="w-6 h-6 text-white/40 animate-bounce" />
        </motion.div>
      </section>

      {/* Content Section */}
      <div className="bg-white/80 backdrop-blur-xl">
        <section id="explore" className="py-24 md:py-32">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center mb-20">
              <motion.h2 {...fadeInUp} className="text-4xl md:text-6xl font-black uppercase tracking-tight text-slate-900 mb-6">
                The KinetiQ-Fit Approach
              </motion.h2>
              <motion.p {...fadeInUp} className="text-xl md:text-3xl font-black text-primary italic mb-8 uppercase tracking-widest leading-relaxed">
                "Movement is medicine. <br className="md:hidden" /> Discipline is freedom."
              </motion.p>
              <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {programmeData.map((prog, index) => (
                <motion.div
                  key={prog.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full flex flex-col border-none shadow-2xl bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-300 group overflow-hidden">
                    <div className="h-1.5 w-full bg-slate-100 group-hover:bg-primary transition-colors" />
                    <CardHeader className="pb-4">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-slate-100 group-hover:bg-primary/10 transition-colors">
                        {prog.icon}
                      </div>
                      <CardTitle className="text-2xl font-black uppercase tracking-tight leading-tight mb-3">
                        {prog.title}
                      </CardTitle>
                      <CardDescription className="text-slate-700 text-sm font-bold leading-relaxed">
                        {prog.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <div className="space-y-4 mt-4 flex-1">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-3">Core Offerings</h4>
                        <ul className="space-y-3">
                          {prog.offerings.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-slate-900 font-bold">
                              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-8 pt-8 border-t border-slate-100">
                        <Link 
                          to={prog.href} 
                          className="flex items-center justify-between gap-2 text-xs font-black uppercase tracking-[0.2em] text-primary group-hover:translate-x-1 transition-all hover:text-primary/80"
                        >
                          <span>{prog.cta}</span>
                          <ArrowRight className="w-5 h-5" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="py-32 bg-slate-950 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        <div className="container px-4 mx-auto max-w-4xl relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-12"
          >
            Join the Tribe
          </motion.h2>
          <Button size="lg" className="rounded-full px-16 py-10 text-xl font-black uppercase hover:scale-105 transition-transform shadow-[0_0_50px_-12px_rgba(255,255,255,0.3)] bg-white text-slate-950 hover:bg-slate-100" asChild>
             <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                Talk to Tribe Leaders
             </a>
          </Button>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      </section>
    </div>
  );
}