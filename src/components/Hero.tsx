import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[85vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden bg-transparent">
      {/* Banner Image Container - Updated with New Homepage Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777618170212_Latest_and_Final_Home_page_photo.jpeg"
          alt="Hero Banner"
          className="w-full h-full object-cover object-center"
        />
        {/* Dynamic Overlay for Text Legibility - Balanced for the new image */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-zinc-900/30" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="container relative z-10 px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="pt-10 flex flex-col items-center"
        >
          {/* Centered Logo Removed as per user request */}

          <span className="inline-block px-5 py-2 mb-12 text-[10px] md:text-xs font-black tracking-[0.4em] uppercase border border-white/20 rounded-full bg-white/10 backdrop-blur-md shadow-2xl text-white">
            The Tribe That Moves
          </span>
          
          <p className="text-lg md:text-2xl text-zinc-100 max-w-4xl mx-auto mb-14 leading-relaxed font-medium drop-shadow-md">
            Movement is more than fitness; it is discipline, endurance, and community.<br className="hidden md:block" />
            From city streets to mountain trails, we build people through shared grit and personal resilience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-48 md:gap-[24rem] lg:gap-[32rem] justify-center items-center">
            <Button size="lg" className="h-16 md:h-20 px-12 text-lg md:text-xl font-black rounded-full shadow-2xl transform hover:scale-105 transition-all w-full sm:w-auto bg-primary hover:bg-primary/90 text-white" asChild>
              <a href="#programs">Explore Programmes</a>
            </Button>
            <Button size="lg" className="h-16 md:h-20 px-12 text-lg md:text-xl font-black rounded-full bg-black text-white hover:bg-zinc-900 transition-all shadow-xl w-full sm:w-auto" asChild>
              <a href="#events" className="inline-flex items-center">
                Upcoming Events <ChevronRight className="ml-2 h-6 w-6" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}