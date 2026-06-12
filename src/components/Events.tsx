import { motion } from "framer-motion";
import { Calendar, MapPin, ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const activeEvents = [
  {
    date: "27th June 2026",
    title: "THE RHYTHM RITUAL",
    location: "Nairobi, Kenya",
    description: "A 16KM guided rhythm run powered by sound, structure, and collective movement. No racing, no headphones—just one tribe moving as one.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1780294344342_Rythm_Ritual_New.jpeg",
    link: "https://forms.gle/gvC9psVQh1pxRr7p8",
  },
  {
    date: "Jan – Dec 2026",
    title: "It's Me vs 2026",
    location: "Virtual + Nairobi",
    description: "A year-long movement challenge — build consistency, confidence, and community. Take ownership of your 2026 ritual.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777572411303_Resized_Me_Vs_2026.jpeg",
    link: "https://docs.google.com/forms/d/1fHFrOPe35UM9wMFeSDUUOM94kSPtK6LX3fNz7-G109M/edit",
  },
  {
    date: "Season 2 — 2026",
    title: "THE KICC ASCENT Season 2",
    location: "KICC, Nairobi CBD",
    description: "Nairobi is loud. Life is heavy. The KICC ASCENT is your pause. Climb. Sweat. Breathe. Reset.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1780295552616_KICC_Ascent_Episode_2.jpeg",
    link: "https://docs.google.com/forms/d/1r1bzV6BeIp8p-SWlqJlCP68aBsm9kCEaV9CozFiccWQ/edit?pli=1",
  },
];

export function Events() {
  return (
    <section id="events" className="py-32 md:py-48 bg-zinc-950 text-white overflow-hidden relative">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary mb-8">ACTIVE EVENTS</h2>
              <h3 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-none">
                The Movement Rituals
              </h3>
              <h4 className="text-zinc-400 text-xl font-medium">
                Step into the arena. Our events are more than races; they are communal acts of discipline.
              </h4>
            </motion.div>
          </div>
          <Button 
            size="lg" 
            className="bg-black text-white hover:bg-zinc-800 rounded-full px-10 h-16 font-black uppercase tracking-wider transition-all border border-zinc-800 shadow-2xl" 
            asChild
          >
            <Link to="/events">View All Events <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {activeEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-zinc-900 rounded-[3rem] overflow-hidden border border-white/5 flex flex-col h-full hover:bg-zinc-800 transition-colors duration-500 shadow-2xl"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-60" />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                    2026 Season
                  </span>
                </div>
              </div>
              <div className="p-10 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-primary text-[10px] font-black mb-6 tracking-[0.2em] uppercase">
                  <Calendar size={14} /> {event.date}
                </div>
                <h4 className="text-3xl font-black mb-6 group-hover:text-primary transition-colors leading-none uppercase tracking-tighter">{event.title}</h4>
                <div className="flex items-start gap-3 text-zinc-400 text-sm mb-8 font-medium">
                  <MapPin size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                  <span>{event.location}</span>
                </div>
                <p className="text-zinc-500 mb-10 flex-1 leading-relaxed text-base">
                  {event.description}
                </p>
                <Button className="w-full h-16 rounded-2xl text-lg font-black uppercase tracking-wider shadow-xl group-hover:scale-[1.02] transition-transform bg-black text-white hover:bg-zinc-800" asChild>
                  <a href={event.link} target="_blank" rel="noopener noreferrer">
                    secure a slot <ExternalLink className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2" />
    </section>
  );
}