import { motion } from "framer-motion";
import { Shield, Zap, Users, Activity, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEO } from "../components/SEO";

const values = [
  {
    title: "Discipline",
    description: "We show up. Consistency is our foundation.",
    icon: <Shield className="w-6 h-6 text-primary" />
  },
  {
    title: "Endurance",
    description: "We go further, building resilient bodies and minds.",
    icon: <Activity className="w-6 h-6 text-primary" />
  },
  {
    title: "Community",
    description: "We move as one. Your growth is our growth.",
    icon: <Users className="w-6 h-6 text-primary" />
  },
  {
    title: "Movement",
    description: "Movement is the catalyst for transformation and life.",
    icon: <Zap className="w-6 h-6 text-primary" />
  },
  {
    title: "Authentic Style",
    description: "We move differently. We wear the movement with pride.",
    icon: <Sparkles className="w-6 h-6 text-primary" />
  }
];

export function AboutUs() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen relative bg-white">
      <SEO 
        title="About Us | The KinetiQ-Fit Story"
        description="Discover the story of KinetiQ-Fit. Founded by Kapere Ndege, we are a movement forged in discipline, endurance, and community."
        keywords="Kapere Ndege, KinetiQ-Fit story, fitness philosophy, movement ecosystem, Africa fitness community"
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden bg-transparent">
        <div className="absolute inset-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777485978950_About_us_Page_Image_New.jpeg"
            alt="About KinetiQ-Fit movement and community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </section>

      {/* Rest of Content */}
      <div className="relative z-10">
        {/* Intro Section */}
        <section className="py-20 bg-white">
          <div className="container px-4 mx-auto max-w-4xl text-center">
            <motion.div {...fadeInUp}>
              <p className="text-2xl md:text-3xl font-black leading-relaxed text-slate-900">
                At KINETIQ-FIT, we don't just train bodies, we build people.
              </p>
              <p className="mt-8 text-lg text-slate-700 leading-loose font-medium">
                We are a movement forged in discipline, endurance, and community. Our mission is to help individuals and organizations unlock their full potential through purposeful movement.
              </p>
              <p className="mt-6 text-xl font-black text-primary italic uppercase tracking-tight">
                This isn't just fitness. This is movement as a way of life.
              </p>
            </motion.div>
          </div>
        </section>

        {/* The Story Section */}
        <section className="py-24 bg-slate-50">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <motion.div 
                className="lg:w-1/2"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-900 mb-6">
                  The Story
                </h2>
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8">
                  Life Moves. So Do I.
                </h3>
                <div className="space-y-6 text-slate-800 text-lg leading-relaxed font-medium">
                  <p>
                    KINETIQ-FIT was founded on a singular conviction: in a world increasingly defined by sedentary habits, burnout, and disconnection, movement is the ultimate remedy.
                  </p>
                  <p>
                    What began as a small circle of dedicated movers has evolved into a high-performance movement ecosystem for individuals and organizations alike.
                  </p>
                </div>
              </motion.div>
              <motion.div 
                className="lg:w-1/2 w-full"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="bg-white p-2 rounded-3xl shadow-2xl border border-slate-100">
                   <img 
                     src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777346674810_About_us_Finale.jpeg" 
                     alt="KinetiQ-Fit Tribe moving together" 
                     className="w-full h-auto rounded-2xl block" 
                   />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section - Known as "High Impact" */}
        <section className="py-24 bg-slate-50">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <motion.h2 {...fadeInUp} className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-900">
                The KinetiQ-Fit Values
              </motion.h2>
              <p className="mt-4 text-slate-700 max-w-2xl mx-auto font-bold uppercase tracking-widest text-xs">
                These are the non-negotiables that define our Tribe
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full border-none shadow-xl bg-white hover:bg-slate-50 transition-all duration-300">
                    <CardContent className="pt-8 flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                        {value.icon}
                      </div>
                      <h4 className="text-lg font-black mb-3 uppercase tracking-tight">{value.title}</h4>
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/5 p-12 rounded-3xl border border-white/10"
              >
                <h3 className="text-3xl font-black uppercase tracking-tight text-primary mb-6">Our Vision</h3>
                <p className="text-xl text-zinc-300 leading-relaxed italic">
                  "To be Africa's leading movement and wellness community, shaping a future where individuals and teams thrive."
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/5 p-12 rounded-3xl border border-white/10"
              >
                <h3 className="text-3xl font-black uppercase tracking-tight text-primary mb-6">Our Mission</h3>
                <p className="text-xl text-zinc-300 leading-relaxed">
                  "To equip people to lead active, resilient lives through world-class movement experiences."
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8"
            >
              Join The Tribe
            </motion.h2>
            <Button size="lg" variant="secondary" className="font-black text-xl px-12 py-8 rounded-full shadow-2xl uppercase hover:scale-105 transition-transform" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                Start Your Journey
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