import { motion } from "framer-motion";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "../components/SEO";

interface EventData {
  date: string;
  title: string;
  location: string;
  description: string;
  image: string;
  link: string;
  status: "active" | "past";
}

const activeEvents: EventData[] = [
  {
    date: "27th June 2026",
    title: "THE RHYTHM RITUAL",
    location: "Nairobi, Kenya",
    description: `RHYTHM RITUAL
Don't Chase the Pace. Follow the Rhythm.

RHYTHM RITUAL is not a race. 
It is a 16KM guided rhythm run powered by sound, structure, and collective movement.

At the heart of the experience is a DJ-led moving convoy, where participants move together through the city to a shared soundtrack. There is no racing, no overtaking, and no headphones—just one tribe moving as one.

Designed to be immersive, social, and energizing, RHYTHM RITUAL transforms a run into a collective experience where music sets the pace and the group creates the energy.

What to Expect

* DJ-led moving convoy
* Controlled pace throughout
* No racing or overtaking
* No headphones
* One shared rhythm from start to finish
* 16KM of movement, music, and connection

Whether you're a runner, walker, cyclist, hiker, or simply someone who loves movement, RHYTHM RITUAL offers a fresh way to experience the city, the tribe, and yourself.

Leave the pressure behind.  Sync in. Move together.

Don't Chase the Pace. Follow the Rhythm.`,
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1780294344342_Rythm_Ritual_New.jpeg",
    link: "https://forms.gle/gvC9psVQh1pxRr7p8",
    status: "active"
  },
  {
    date: "Jan – Dec 2026",
    title: "It's Me vs 2026",
    location: "Virtual + Nairobi",
    description: "A year-long movement challenge — build consistency, confidence, and community. Take ownership of your 2026 ritual.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777572411303_Resized_Me_Vs_2026.jpeg",
    link: "https://docs.google.com/forms/d/1fHFrOPe35UM9wMFeSDUUOM94kSPtK6LX3fNz7-G109M/edit",
    status: "active"
  },
  {
    date: "Season 2 — 2026",
    title: "THE KICC ASCENT Season 2",
    location: "KICC, Nairobi CBD",
    description: `Reserve Your Spot!

Nairobi is loud. Life is heavy. Screens are constant.
The KICC ASCENT is your pause.
Climb. Sweat. Breathe. Reset.
https://docs.google.com/forms/d/1r1bzV6BeIp8p-SWlqJlCP68aBsm9kCEaV9CozFiccWQ/edit?pli=1`,
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1780295552616_KICC_Ascent_Episode_2.jpeg",
    link: "https://docs.google.com/forms/d/1r1bzV6BeIp8p-SWlqJlCP68aBsm9kCEaV9CozFiccWQ/edit?pli=1",
    status: "active"
  }
];

const pastEvents: EventData[] = [
  {
    date: "25th April 2026",
    title: "The Commitment Run/Walk",
    location: "Ngong Road Forest, Nairobi",
    description: "A holiday morning in nature, with good people, good vibes, and a promise to yourself. Honouring the spirit of discipline.",
    image: "https://kinetiq-fit.sites.repaint.com/commitment-run-medal.jpeg",
    link: "/gallery",
    status: "past"
  },
  {
    date: "Past Season",
    title: "The Eastern Bypass Run",
    location: "Eastern Bypass, Nairobi",
    description: "Capturing the energy and scale of our most iconic route. A marathon of community and endurance on the open road.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777536148255_Eastern_bypass.jpeg",
    link: "/gallery",
    status: "past"
  },
  {
    date: "Season 1 — 2026",
    title: "The KICC Ascent",
    location: "KICC, Nairobi CBD",
    description: "Urban loops through Nairobi's CBD followed by a vertical tower ascent. A discipline ritual like no other.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777572429952_Resized_KICC.jpeg",
    link: "/gallery",
    status: "past"
  }
];

export function EventsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <SEO 
        title="Upcoming Events | Rituals of Discipline"
        description="Join the Tribe for upcoming movement rituals. From the Rhythm Ritual to the KICC Ascent, secure your slot for Nairobi's premier endurance experiences."
        keywords="fitness events Nairobi, trail running events, rhythm ritual, KICC ascent challenge, movement community events"
      />
      {/* Hero Banner Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-transparent">
        <div className="absolute inset-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777485888363_Events_Page_Photo_New.jpeg"
            alt="Events and Rituals of Discipline"
            className="w-full h-full object-cover opacity-100"
          />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-white font-black uppercase tracking-[0.3em] drop-shadow-2xl bg-black/20 backdrop-blur-sm py-2 px-4 rounded-lg inline-block">
              Rituals of Discipline and Community
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <div className="py-24 relative z-10">
        <div className="container px-4 mx-auto">
          
          {/* Signature Rituals Section */}
          <section className="mb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="max-w-4xl mb-16">
                <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary mb-6">Signature Rituals</h2>
                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-slate-900 mb-8 leading-tight">
                  The Year-Long Discipline Series
                </h3>
                <p className="text-xl text-slate-600 font-medium leading-relaxed">
                  These flagship experiences define the KINETIQ-FIT identity. They are structured rituals designed to build Calm Strength, Grit, and Endurance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {[
                  {
                    title: "",
                    subtitle: "365 Days of Grit",
                    description: "The true test of the Tribe is not how we move at events — it is how we move every day. A self-governed discipline where participants track daily walking, running, cycling, or training.",
                    items: [
                      { label: "Mission", text: "365 days of accountability" },
                      { label: "Method", text: "Track movement. Stay in rhythm" },
                      { label: "Outcome", text: "Transformation through consistency" }
                    ]
                  },
                  {
                    title: "The Kick Off",
                    subtitle: "Start Ready. Move First.",
                    description: "The opening ritual of our calendar — a declaration of discipline for the year ahead. We don't wait for motivation; we set the momentum.",
                    items: [
                      { label: "Theme", text: "Momentum & Intent" },
                      { label: "Focus", text: "Discipline & Shared Energy" },
                      { label: "Experience", text: "Community movement to set the tone for the year" }
                    ]
                  },
                  {
                    title: "The Final Lap",
                    subtitle: "Finish the Journey. Honour the Discipline.",
                    description: "The closing ritual of the KINETIQ-FIT year — a celebration of the endurance and consistency built across the seasons.",
                    items: [
                      { label: "Theme", text: "Completion & Reflection" },
                      { label: "Focus", text: "Consistency & Community" },
                      { label: "Experience", text: "Symbolic year-end movement gathering" }
                    ]
                  }
                ].map((ritual, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
                  >
                    {ritual.title && (
                      <h4 className="text-primary font-black uppercase tracking-widest text-xs mb-4">{ritual.title}</h4>
                    )}
                    <p className="text-slate-900 font-black uppercase tracking-tighter text-2xl mb-6 leading-tight group-hover:text-primary transition-colors">{ritual.subtitle}</p>
                    
                    <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 flex-grow">
                      {ritual.description}
                    </p>

                    <div className="space-y-6 pt-6 border-t border-slate-50">
                      {ritual.items.map((item, j) => (
                        <div key={j} className="space-y-1">
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</span>
                          <p className="text-slate-700 font-bold uppercase tracking-tight text-sm leading-tight">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center md:text-left">
                <p className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-slate-900">
                  Performance & Culture.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Upcoming Events Section */}
          <section className="mb-32">
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-900">Upcoming Events</h2>
              <div className="h-1 flex-grow bg-primary/20 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {activeEvents.map((event, index) => (
                <EventCard key={index} event={event} index={index} />
              ))}
            </div>
          </section>

          {/* Past Events Section */}
          <section className="mb-32">
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-400">Past Events</h2>
              <div className="h-1 flex-grow bg-slate-200 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {pastEvents.map((event, index) => (
                <EventCard key={index} event={event} index={index} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function EventCard({ event, index }: { event: EventData; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col h-full hover:shadow-2xl transition-all duration-500"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
        <div className="absolute top-6 left-6">
          <span className={`px-4 py-1.5 ${event.status === 'active' ? 'bg-primary' : 'bg-slate-500'} text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg`}>
            {event.status === 'active' ? 'Booking Open' : 'Completed'}
          </span>
        </div>
      </div>
      
      <div className="p-10 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-primary text-xs font-black mb-6 tracking-[0.2em] uppercase">
          <Calendar size={16} /> {event.date}
        </div>
        <h4 className="text-3xl font-black mb-6 text-slate-900 group-hover:text-primary transition-colors leading-none uppercase tracking-tighter">
          {event.title}
        </h4>
        <div className="flex items-start gap-3 text-slate-600 text-sm mb-8 font-medium">
          <MapPin size={18} className="mt-0.5 flex-shrink-0 text-primary" />
          <span>{event.location}</span>
        </div>
        <p className="text-slate-500 mb-10 flex-1 leading-relaxed text-base font-medium">
          {event.description}
        </p>
        <Button 
          className={`w-full h-16 rounded-2xl text-lg font-black uppercase tracking-wider shadow-xl transition-all ${
            event.status === 'active' ? 'bg-primary hover:bg-primary/90' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`} 
          asChild
        >
          {event.link.startsWith('http') ? (
            <a href={event.link} target="_blank" rel="noopener noreferrer">
              {event.status === 'active' ? 'secure a slot' : 'View Memories'} <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          ) : (
            <a href={event.link}>
              {event.status === 'active' ? 'secure a slot' : 'View Memories'} <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          )}
        </Button>
      </div>
    </motion.div>
  );
}