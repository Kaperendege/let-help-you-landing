import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ShoppingBag, ExternalLink, ArrowDown, LayoutGrid, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState, useEffect, useMemo } from "react";
import { inventoryService } from "@/lib/inventory-service";
import { Product } from "@/types/inventory";
import { ProductCard } from "@/components/Armoury/ProductCard";
import { InventoryManager } from "@/components/Armoury/InventoryManager";
import { useLocation } from "react-router-dom";
import { SEO } from "../components/SEO";

interface ArmouryProps {
  arrivalLimit?: number;
}

export function Armoury({ arrivalLimit = 12 }: ArmouryProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const { search } = useLocation();

  useEffect(() => {
    setProducts(inventoryService.getProducts());
  }, []);

  // Handle product linking/scrolling
  useEffect(() => {
    const params = new URLSearchParams(search);
    const productId = params.get('product');
    
    if (productId && products.length > 0) {
      setTimeout(() => {
        const element = document.getElementById(`product-${productId}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
          // Temporary highlight effect
          element.classList.add("ring-2", "ring-primary", "ring-offset-8", "rounded-2xl");
          setTimeout(() => {
            element.classList.remove("ring-2", "ring-primary", "ring-offset-8");
          }, 3000);
        }
      }, 500);
    }
  }, [search, products]);

  const refreshProducts = () => {
    setProducts(inventoryService.getProducts());
  };

  const handleOrder = (productName: string, size?: string, color?: string) => {
    let message = `Hi, I would like to order the ${productName}`;
    if (size) message += ` in size ${size}`;
    if (color) message += ` (${color})`;
    
    toast.success(`Opening WhatsApp to order ${productName}`);
    setTimeout(() => {
      window.open(`https://api.whatsapp.com/send?phone=254724436800&text=${encodeURIComponent(message)}`, "_blank");
    }, 800);
  };

  const scrollToProducts = () => {
    const element = document.getElementById("product-grid");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Logic to separate New Arrivals
  // Assuming higher ID means newer
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => b.id - a.id);
  }, [products]);

  const newArrivals = useMemo(() => {
    return sortedProducts.slice(0, arrivalLimit);
  }, [sortedProducts, arrivalLimit]);

  const remainingProducts = useMemo(() => {
    return sortedProducts.slice(arrivalLimit);
  }, [sortedProducts, arrivalLimit]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <SEO 
        title="Armoury | KinetiQ-Fit Official Gear"
        description="Shop official KinetiQ-Fit gear. Designed for endurance, discipline, and everyday movement. Functional Battle Wear for the Tribe."
        keywords="KinetiQ-Fit shop, fitness apparel Nairobi, workout gear Africa, functional battle wear, gym clothes"
      />
      {/* Redesigned Armoury Hero - Improved Visibility */}
      <section className="relative min-h-[90vh] md:min-h-screen w-full flex items-center py-20 md:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777644594472_Armoury__banner_last.jpeg"
            alt="KinetiQ-Fit Armoury Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
        </div>

        <div className="container relative z-10 px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-1.5 mb-8 text-[10px] md:text-xs font-black tracking-[0.4em] uppercase bg-primary text-white shadow-xl">
              Wear the Movement
            </span>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 md:w-20 bg-primary" />
              <p className="text-lg md:text-2xl font-black uppercase tracking-widest text-zinc-300">
                KinetiQ-Fit Official Gear
              </p>
            </div>

            <div className="space-y-8">
              <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white leading-[0.9]">
                Functional <br /> 
                <span className="text-primary italic">Battle</span> Wear
              </h1>

              <p className="text-lg md:text-2xl font-medium text-zinc-100 leading-relaxed max-w-2xl border-l-4 border-primary pl-6 py-2 bg-black/20 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none">
                Designed for endurance, discipline, and everyday movement. 
                Our gear reflects the identity of <span className="text-primary font-bold italic">The Tribe That Moves</span>. 
                Authentic. Functional. Movement-Driven.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
                <Button 
                  size="lg"
                  className="h-16 px-10 text-lg font-black uppercase tracking-widest rounded-none bg-white text-black hover:bg-zinc-200 transition-all group shadow-2xl"
                  onClick={scrollToProducts}
                >
                  Shop Now
                  <ShoppingBag className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
                
                <a 
                  href="https://api.whatsapp.com/send?phone=254724436800" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white hover:text-primary transition-colors py-4 group"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/30 group-hover:border-primary transition-colors bg-white/5 backdrop-blur-sm">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-zinc-300 font-bold">Inquiry & Orders</span>
                    <span className="block text-sm font-black uppercase tracking-wider">Chat to Order <ExternalLink className="inline w-4 h-4 ml-1" /></span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 cursor-pointer hidden md:flex"
          onClick={scrollToProducts}
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Explore Collection</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* Product Grid */}
      <section id="product-grid" className="py-24 md:py-32 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-zinc-900 leading-[0.9] mb-4">
                The <span className="text-primary italic">KinetiQ</span> <br /> Armoury
              </h2>
              <p className="text-zinc-500 font-medium text-lg">
                Explore our full collection of functional gear designed for movement.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-zinc-50 px-6 py-4 rounded-2xl border border-zinc-100">
              <div className="text-right">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Global Delivery</p>
                <p className="font-black text-zinc-900 uppercase">Across Africa</p>
              </div>
              <div className="w-[1px] h-10 bg-zinc-200" />
              <div className="text-left">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Secure Payments</p>
                <p className="font-black text-zinc-900 uppercase">M-PESA / Card</p>
              </div>
            </div>
          </div>

          <div className="w-full space-y-24">
            {/* New Arrivals Section */}
            {newArrivals.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-12">
                  <Sparkles className="text-primary w-6 h-6" />
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-zinc-900">
                    New <span className="text-primary italic">Arrivals</span>
                  </h3>
                  <div className="h-[2px] flex-grow bg-zinc-100" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Latest Drops</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-x-10 md:gap-y-16">
                  <AnimatePresence mode="wait">
                    {newArrivals.map((product, index) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        index={index} 
                        onOrder={handleOrder} 
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Main Collection Section */}
            {remainingProducts.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-12">
                  <LayoutGrid className="text-zinc-400 w-5 h-5" />
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-zinc-900">
                    Full <span className="text-primary italic">Collection</span>
                  </h3>
                  <div className="h-[2px] flex-grow bg-zinc-100" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">{remainingProducts.length} Items</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-x-10 md:gap-y-16">
                  <AnimatePresence mode="wait">
                    {remainingProducts.map((product, index) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        index={index + arrivalLimit} 
                        onOrder={handleOrder} 
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
            
            {products.length === 0 && (
              <div className="py-20 text-center border-2 border-dashed border-zinc-100 rounded-3xl">
                <ShoppingBag className="mx-auto mb-4 text-zinc-200" size={48} />
                <p className="text-zinc-400 font-bold uppercase tracking-widest">No items found in the armoury yet.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Tribe CTA */}
      <section className="py-24 md:py-32 bg-zinc-900 text-white relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-primary/5 -skew-x-12 -translate-x-1/2" />
        
        <div className="container relative z-10 px-4 mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <ShoppingBag className="mx-auto mb-8 text-primary" size={64} />
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.8]">
              Join The Tribe <br /> <span className="text-primary italic">In Movement</span>
            </h2>
            <p className="text-zinc-400 text-xl font-medium mb-12 max-w-2xl mx-auto">
              Our gear is more than apparel; it's a badge of discipline and endurance. 
              Join thousands of movers across the continent.
            </p>
            <Button 
              size="lg" 
              className="rounded-none h-16 px-12 text-lg font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-xl bg-white text-black hover:bg-zinc-200"
              asChild
            >
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                Join Community
              </a>
            </Button>
          </div>
        </div>
      </section>

      <InventoryManager products={products} onUpdate={refreshProducts} />
    </div>
  );
}