import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export interface GalleryItem {
  title: string;
  description: string;
  banner: string;
  link?: string;
  tag: string;
  type: "past" | "recent";
}

const galleryItems: GalleryItem[] = [
  {
    title: "THE KICC ASCENT SEASON 1",
    description: "Season 1. Video: https://www.swisstransfer.com/d/5da9213a-92c2-4bc6-94be-6ab5d296bfbe",
    banner: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1780297682218_Kiic_gallery_main_image..jpeg",
    link: "https://drive.google.com/drive/folders/1zyuYN3jJasZMv1-InH-gbQdrjHlvHJiH",
    tag: "Past Event",
    type: "past"
  },
  {
    title: "Commitment Run",
    description: "Honouring the spirit of discipline and endurance. A testament to personal grit and community support.",
    banner: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777530397924_Commitment.jpeg",
    link: "https://drive.google.com/drive/folders/11yKpsLmyOTKGr4gvsEYKbc28QDVusnlP?usp=sharing",
    tag: "Past Event",
    type: "past"
  },
  {
    title: "The Eastern Bypass Photos",
    description: "Capturing the energy and scale of our most iconic route. Relive the moments from the open road.",
    banner: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777530412430_Eastern_bypass.jpeg",
    link: "https://drive.google.com/drive/folders/1G43p-MQY1Nb9vtF5hWweHlK0nclHYog_",
    tag: "Past Event",
    type: "past"
  }
];

interface GalleryProps {
  showOnlyRecent?: boolean;
}

export function Gallery({ showOnlyRecent = false }: GalleryProps) {
  const filteredItems = showOnlyRecent 
    ? galleryItems.filter(item => item.type === "recent")
    : galleryItems;

  return (
    <section id="gallery" className="bg-zinc-50 py-24 md:py-32">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-primary mb-4">Gallery</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">Captured Moments</h3>
            <p className="text-zinc-500 text-lg md:text-xl font-medium">
              The Tribe in motion. Documentation of grit, discipline, and community.
            </p>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {filteredItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden group shadow-xl cursor-pointer bg-zinc-200"
            >
              {item.link && (
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="absolute inset-0 z-20"
                  aria-label={`View ${item.title} gallery`}
                />
              )}
              
              <img
                src={item.banner}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
              />
              
              <div className="absolute top-6 right-6 z-10">
                <span className="bg-white text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  {item.tag}
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-10">
                <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                  <h4 className="text-2xl md:text-3xl font-black text-white mb-3 uppercase italic tracking-tighter">
                    {item.title}
                  </h4>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {item.description}
                  </p>
                  
                  {item.link ? (
                    <div className="flex items-center gap-2 text-white font-black group-hover:gap-3 transition-all duration-300">
                      <span className="uppercase tracking-wider text-xs">View Full Gallery</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-white/50 font-black">
                      <span className="uppercase tracking-wider text-xs">Tribe Exclusive</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {showOnlyRecent && filteredItems.length > 0 && (
          <div className="mt-20 text-center">
            <Button size="lg" className="h-16 px-12 rounded-full font-black uppercase tracking-wider shadow-2xl hover:scale-105 transition-transform" asChild>
              <Link to="/gallery">
                View Past Events Gallery <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        )}
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-400 font-bold uppercase tracking-widest">More moments coming soon...</p>
          </div>
        )}
      </div>
    </section>
  );
}