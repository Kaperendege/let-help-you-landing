import { Gallery } from "../components/Gallery";
import { motion } from "framer-motion";
import { SEO } from "../components/SEO";

export function GalleryPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Gallery | Relive the Grit"
        description="Take a look at the KinetiQ-Fit community in action. From urban runs to forest trails, witness the discipline and endurance of the tribe."
        keywords="fitness gallery, Nairobi running photos, KinetiQ-Fit events, movement community photos"
      />
      {/* Hero Banner Section */}
      <section className="relative w-full h-[50vh] md:h-[80vh] overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777617913534_Gallary_bannaer_best.jpeg"
            alt="KinetiQ-Fit community movement gallery banner"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle gradient overlay to preserve image clarity while providing depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
          <div className="w-1 h-12 bg-gradient-to-b from-white/60 to-transparent rounded-full" />
        </div>
      </section>

      {/* Tagline Section - Repositioned from banner */}
      <div className="bg-white py-12 md:py-16 border-b border-zinc-100">
        <div className="container mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xl md:text-3xl text-zinc-900 font-black uppercase tracking-[0.2em] italic"
          >
            Relive the Grit | Celebrate the Tribe
          </motion.p>
        </div>
      </div>

      {/* Gallery Grid Section */}
      <div className="bg-zinc-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-white rounded-[2.5rem] shadow-2xl shadow-zinc-200/50 overflow-hidden border border-zinc-100"
          >
            <Gallery showOnlyRecent={false} />
          </motion.div>
        </div>
      </div>

      {/* Quote Section */}
      <section className="py-24 md:py-32 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_70%)]" />
        </div>
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-7xl font-black italic uppercase tracking-tighter leading-tight"
          >
            "Every mile tells a story."
          </motion.p>
        </div>
      </section>
    </div>
  );
}