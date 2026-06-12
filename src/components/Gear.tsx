import { motion } from "framer-motion";
import { MessageCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const featuredProducts = [
  {
    name: "2-Piece Hoodie & Pants Suit Set",
    price: "KSh 5,200",
    image: "https://kinetiq-fit.sites.repaint.com/kinetiq-hoodie-pants-set-88c2.jpg",
    description: "High-performance gear for loops, runs and gym",
    badge: "Best Seller"
  },
  {
    name: "2-Piece Thumbnail Joggers",
    price: "KSh 5,200",
    image: "https://kinetiq-fit.sites.repaint.com/kinetiq-thumbnail-joggers-49a1.jpg",
    description: "High-performance gear for loops, runs and gym",
    badge: "Essential"
  },
  {
    name: "Casual 2-Piece Collar Zipper Pant Suit",
    price: "KSh 4,000",
    image: "https://kinetiq-fit.sites.repaint.com/casual-2-piece-solid-color-colla-6f33.jpg",
    description: "High-performance gear for loops, runs and gym",
    badge: "Featured"
  },
  {
    name: "Casual Pullover Hoodie Sweat Pants Set",
    price: "KSh 4,000",
    image: "https://kinetiq-fit.sites.repaint.com/casual-pullover-hoodie-sweat-pan-5b3d.jpg",
    description: "Hoodies and loose-fit sets for post-training",
    badge: "Popular"
  },
];

export function Gear() {
  return (
    <section id="gear" className="bg-white overflow-hidden py-32 md:py-48">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary mb-8">THE ARMOURY</h2>
              <h3 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-none">
                Wear the Movement
              </h3>
              <p className="text-zinc-500 text-xl font-medium">
                Affordable, functional, and stylish wear designed to keep you moving and confident every day.
              </p>
            </motion.div>
          </div>
          <div className="flex gap-4">
            <Button size="lg" variant="outline" className="hidden sm:flex rounded-full px-8 h-14 font-black uppercase tracking-wider border-2 border-primary text-primary hover:bg-primary hover:text-white" asChild>
              <Link to="/armoury">Browse Full Shop</Link>
            </Button>
            <Button size="lg" className="rounded-full px-8 h-14 font-black uppercase tracking-wider shadow-xl" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                Join the Tribe
              </a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-zinc-50 mb-8 shadow-2xl transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-6 md:p-8 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                   {product.badge ? (
                      <Badge className="bg-white text-black font-black uppercase tracking-widest px-4 py-1 border-none shadow-lg">{product.badge}</Badge>
                   ) : (
                      <Badge className="bg-white text-black font-black uppercase tracking-widest px-4 py-1 border-none shadow-lg">Featured</Badge>
                   )}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
                <div className="absolute bottom-8 left-8 right-8 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <Button className="w-full bg-white text-black hover:bg-zinc-100 font-black uppercase tracking-wider h-12 rounded-xl shadow-2xl" asChild>
                     <a 
                       href={`https://api.whatsapp.com/send?phone=254724436800&text=Hi, I would like to order the ${product.name}`} 
                       target="_blank" 
                       rel="noopener noreferrer"
                     >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Order Now
                     </a>
                  </Button>
                </div>
              </div>
              <div className="flex justify-between items-start px-2">
                <div className="flex-1 mr-2">
                  <h4 className="font-black text-xl mb-1 group-hover:text-primary transition-colors uppercase tracking-tight line-clamp-1">{product.name}</h4>
                  <p className="text-primary font-black text-2xl mb-1">{product.price}</p>
                  <p className="text-zinc-500 text-xs font-medium line-clamp-2">{product.description}</p>
                </div>
                <Link to="/armoury" className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all shrink-0">
                  <ChevronRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center sm:hidden">
          <Button variant="outline" className="w-full h-16 rounded-2xl font-black uppercase tracking-wider border-2 border-primary text-primary" asChild>
            <Link to="/armoury">Browse All Gear</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}