import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  Activity,
  ArrowRight,
  Bike,
  Music,
  Megaphone,
  Flag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SEO } from "../components/SEO";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function KinetiqFitCart() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900 font-sans">
      <SEO 
        title="KINETIQ-FIT Cart | Mobile Activation Platform"
        description="The KINETIQ-FIT Cart is a mobile sound, engagement, and activation platform designed for wellness events, fitness activations, and community runs."
        keywords="KINETIQ-FIT Cart, mobile sound system, event activation, fitness platform, community events Nairobi"
      />
      
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-white">
        <div className="relative w-full">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1781245531170_Kinetiq_Cart.jpeg"
            alt="KINETIQ-FIT Cart - Mobile Activation Platform"
            className="w-full h-auto block"
          />
          <div className="absolute inset-0 z-10 flex items-end justify-center pb-6 md:pb-12 lg:pb-16 bg-black/5">
            <div className="container px-4 mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="max-w-4xl mx-auto"
              >
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base font-black rounded-full shadow-2xl hover:scale-105 transition-all bg-primary hover:bg-primary/90 text-white" asChild>
                    <a href="#contact">Book for Your Event</a>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTION 1: INTRODUCTION */}
      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div {...fadeInUp}>
              <Badge className="mb-4 bg-primary text-white border-none rounded-full px-4 py-1 font-bold">INNOVATION</Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
                MOVE ENERGY. ANYWHERE. <br />
                <span className="text-primary">Turn Every Event Into An Experience.</span>
              </h1>
              <p className="text-xl md:text-2xl text-zinc-600 font-medium leading-relaxed mb-12">
                The KINETIQ-FIT Cart is a mobile sound, engagement, and activation platform designed for runs, walks, wellness events, fitness activations, charity fundraisers, community events, and brand campaigns.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE CAPABILITIES */}
      <section className="py-24 bg-zinc-50 border-y border-zinc-100">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp} className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none text-zinc-950">
                Built for <span className="text-primary">Movement</span>
              </h2>
              <p className="text-lg md:text-xl text-zinc-700 font-medium leading-relaxed">
                Powered by an e-bike and built for movement, the cart brings professional sound, live announcements, music, crowd engagement, and mobile brand visibility directly to your audience.
              </p>
              
              <div className="space-y-6">
                {[
                  { text: "Professional Mobile Sound System", icon: <Music /> },
                  { text: "Live Announcements & Emcee Ready", icon: <Megaphone /> },
                  { text: "High-Visibility Brand Activation", icon: <Flag /> },
                  { text: "Sustainable E-Bike Integration", icon: <Bike /> }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="flex-shrink-0 p-4 bg-white rounded-2xl text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <p className="text-lg font-black uppercase tracking-tight text-zinc-800">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-square"
            >
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1781245531170_Kinetiq_Cart.jpeg" 
                alt="KINETIQ-FIT Cart in Action" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: USAGE SCENARIOS */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">
              Where Energy <span className="text-primary">Moves</span>
            </h2>
            <p className="text-xl text-zinc-500 font-medium uppercase tracking-widest italic">Versatile activation for any environment</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Community Runs & Walks", icon: <Activity className="w-8 h-8" />, desc: "Leading the pack with sound and energy that moves with the participants." },
              { title: "Brand Campaigns", icon: <Target className="w-8 h-8" />, desc: "Eye-catching mobile visibility for product launches and brand activations." },
              { title: "Wellness Events", icon: <Zap className="w-8 h-8" />, desc: "Create an immersive fitness environment anywhere, from parks to parking lots." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-zinc-50 border border-zinc-100 hover:bg-zinc-950 hover:text-white transition-all group duration-500 flex flex-col items-center text-center"
              >
                <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-zinc-600 group-hover:text-zinc-400 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-12 md:p-16 rounded-[3.5rem] bg-zinc-950 text-white shadow-2xl"
            >
              <p className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight">
                "Whether you're leading a community run, launching a product, hosting a corporate wellness day, or raising funds for a cause, the <span className="text-primary">KINETIQ-FIT Cart</span> helps you create energy that moves with people."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section id="contact" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <Activity className="w-[800px] h-[800px]" />
        </div>
        
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-10 leading-[0.85]">
              READY TO <br />
              MOVE THE <br />
              ENERGY?
            </h2>
            
            <div className="space-y-4 mb-16">
              <p className="text-xl md:text-2xl font-bold italic text-white/90 uppercase tracking-widest">
                Book the KINETIQ-FIT Cart for your next event.
              </p>
            </div>
            
            <Button size="lg" className="h-20 px-12 rounded-full font-black uppercase tracking-wider bg-zinc-950 hover:bg-white hover:text-primary text-white transition-all transform hover:scale-105 shadow-2xl" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                WhatsApp to Inquire <ArrowRight className="ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
