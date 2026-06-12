import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Philosophy() {
  return (
    <section id="about" className="relative py-32 md:py-48 overflow-hidden flex items-center min-h-[700px]">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777618170212_Latest_and_Final_Home_page_photo.jpeg"
          alt="Philosophy Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-zinc-950/80" />
      </div>

      <div className="container px-4 mx-auto relative z-10 text-white">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary mb-8">PHILOSOPHY & VALUES</h2>
            <h3 className="text-4xl md:text-7xl font-black tracking-tighter mb-10 uppercase leading-none">What We Stand For</h3>
            <p className="text-zinc-300 text-lg md:text-2xl mb-12 leading-relaxed max-w-3xl mx-auto font-medium">
              KINETIQ-FIT is more than a gym or a club. It's a philosophy of intentional movement. We believe that strength is cultivated in the quiet moments of consistency.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-10 md:p-14 rounded-[3rem] bg-white/5 backdrop-blur-xl border border-white/10 relative group hover:bg-white/10 transition-all duration-500"
          >
            <Quote className="absolute top-10 right-10 text-primary/10 h-24 w-24" />
            <h4 className="text-3xl font-black mb-6 text-white uppercase tracking-tighter italic">Calm Strength</h4>
            <blockquote className="italic text-xl text-zinc-100 mb-8 border-l-4 border-primary pl-6 py-2 leading-relaxed font-bold">
              "Strength is not loud. Strength is consistent."
            </blockquote>
            <div className="text-zinc-400 text-lg leading-relaxed space-y-2">
              <p>We believe in steady growth, intentional movement, and quiet resilience.</p>
              <p>We don’t chase noise. We build the core.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-10 md:p-14 rounded-[3rem] bg-white/5 backdrop-blur-xl border border-white/10 relative group hover:bg-white/10 transition-all duration-500"
          >
            <Quote className="absolute top-10 right-10 text-primary/10 h-24 w-24" />
            <h4 className="text-3xl font-black mb-6 text-white uppercase tracking-tighter italic">Pure Grit</h4>
            <div className="italic text-xl text-zinc-100 mb-8 border-l-4 border-primary pl-6 py-2 leading-relaxed font-bold space-y-2">
              <p>Grit</p>
              <p>"Grit is choosing discipline over comfort."</p>
            </div>
            <div className="text-zinc-400 text-lg leading-relaxed space-y-2">
              <p>We don’t rely on fleeting motivation.</p>
              <p>We build grit through the miles, the sweat, and the discipline.</p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mt-32 text-center"
        >
          <p className="text-4xl md:text-8xl font-black italic text-white/5 uppercase tracking-tighter select-none">
            "Life Moves. So Do I."
          </p>
        </motion.div>
      </div>
    </section>
  );
}