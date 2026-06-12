import { motion } from "framer-motion";
import { MessageCircle, Maximize2, Share2, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/inventory";
import { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { ShareMenu } from "../ShareMenu";
import { toast } from "sonner";
import { useLocation } from "react-router-dom";

interface ProductCardProps {
  product: Product;
  index: number;
  onOrder: (name: string, size?: string, color?: string) => void;
}

export function ProductCard({ product, index, onOrder }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || "");
  const [dialogOpen, setDialogOpen] = useState(false);
  const { search } = useLocation();

  const hasMultipleImages = product.images && product.images.length > 1;
  const hasImages = (product.images && product.images.length > 0) || product.image;
  const productUrl = `https://kinetiq-fit.com/armoury?product=${product.id}`;

  // Check if this product should have the model's face cropped
  // Targets: SculptFlex and Teen Core sets
  // BUT: Exempt "KINETIQ SculptFlex Elevate Set" and "KINETIQ-FIT // CORE SET \u2014 TEEN EDITION" from faceless crop to show full image
  const isFaceless = (product.name.includes("SculptFlex") || product.name.includes("CORE SET \u2014 TEEN EDITION")) && 
                     product.name !== "KINETIQ SculptFlex Elevate Set" && 
                     product.name !== "KINETIQ-FIT // CORE SET \u2014 TEEN EDITION";

  // Check if this product should be open based on URL
  useEffect(() => {
    const params = new URLSearchParams(search);
    const productId = params.get('product');
    if (productId === product.id.toString()) {
      // Delay slightly to ensure smooth entry and scrolling has finished
      const timer = setTimeout(() => {
        setDialogOpen(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [search, product.id]);

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(productUrl);
    toast.success("Product link copied to clipboard!");
  };

  return (
    <motion.div
      id={`product-${product.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group cursor-default scroll-mt-32"
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-50 rounded-2xl mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500 border border-zinc-100 group-hover:border-primary/20">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild disabled={!hasImages}>
            <div className={cn(
              "w-full h-full relative group/image",
              hasImages ? "cursor-zoom-in" : "cursor-default flex flex-col items-center justify-center bg-zinc-100 text-zinc-400 p-8 text-center"
            )}>
              {hasImages ? (
                <>
                  {hasMultipleImages ? (
                    <Carousel className="w-full h-full">
                      <CarouselContent className="h-full">
                        {product.images?.map((img, i) => (
                          <CarouselItem key={i} className="flex items-center justify-center h-full">
                            <div className={cn(
                              "flex items-center justify-center w-full h-full overflow-hidden",
                              isFaceless ? "p-0" : "p-6 md:p-8"
                            )}>
                              <img
                                src={img}
                                alt={`${product.name} view ${i + 1}`}
                                className={cn(
                                  "transition-transform duration-700",
                                  isFaceless 
                                    ? "w-full h-full object-cover object-bottom scale-125 origin-bottom group-hover:scale-[1.35]" 
                                    : "max-w-full max-h-full object-contain group-hover:scale-110"
                                )}
                              />
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <CarouselNext className="right-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Carousel>
                  ) : (
                    <div className={cn(
                      "flex items-center justify-center w-full h-full overflow-hidden",
                      isFaceless ? "p-0" : "p-6 md:p-8"
                    )}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className={cn(
                          "transition-transform duration-700",
                          isFaceless 
                            ? "w-full h-full object-cover object-bottom scale-125 origin-bottom group-hover:scale-[1.35]" 
                            : "max-w-full max-h-full object-contain group-hover:scale-110"
                        )}
                      />
                    </div>
                  )}
                  
                  {/* Full View Hint */}
                  <div className="absolute top-4 left-4 z-20 opacity-0 group-hover/image:opacity-100 transition-opacity bg-black/40 backdrop-blur-md p-2 rounded-full text-white pointer-events-none">
                    <Maximize2 size={16} />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="p-4 bg-zinc-200 rounded-full">
                    <ImageIcon size={32} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-black uppercase tracking-widest text-xs">Image Coming Soon</p>
                    <p className="text-[10px] font-bold mt-1">This product is currently being updated</p>
                  </div>
                </div>
              )}
            </div>
          </DialogTrigger>
          {hasImages && (
            <DialogContent className="max-w-[95vw] md:max-w-[80vw] lg:max-w-[70vw] p-0 border-none bg-transparent shadow-none">
              <div className="relative w-full h-[80vh] flex items-center justify-center bg-zinc-950/90 rounded-3xl overflow-hidden backdrop-blur-xl">
                {hasMultipleImages ? (
                  <Carousel className="w-full h-full">
                    <CarouselContent className="h-full">
                      {product.images?.map((img, i) => (
                        <CarouselItem key={i} className="flex items-center justify-center h-[80vh]">
                          <div className={cn(
                            "flex items-center justify-center w-full h-full overflow-hidden",
                            isFaceless ? "p-0" : "p-4 md:p-12"
                          )}>
                            <img
                              src={img}
                              alt={`${product.name} full view ${i + 1}`}
                              className={cn(
                                "transition-transform duration-700",
                                isFaceless 
                                  ? "w-full h-full object-cover object-bottom scale-125 origin-bottom" 
                                  : "max-w-full max-h-full object-contain"
                              )}
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4 h-12 w-12 bg-white/10 border-white/20 text-white hover:bg-white/20" />
                    <CarouselNext className="right-4 h-12 w-12 bg-white/10 border-white/20 text-white hover:bg-white/20" />
                  </Carousel>
                ) : (
                  <div className={cn(
                    "flex items-center justify-center h-full w-full overflow-hidden",
                    isFaceless ? "p-0" : "p-4 md:p-12"
                  )}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className={cn(
                        "transition-transform duration-700",
                        isFaceless 
                          ? "w-full h-full object-cover object-bottom scale-125 origin-bottom" 
                          : "max-w-full max-h-full object-contain"
                      )}
                    />
                  </div>
                )}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 text-white text-center">
                  <p className="font-black uppercase tracking-widest text-sm">{product.name}</p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight">{product.price}</p>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>
        
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <Badge className="bg-zinc-900 text-white font-black uppercase tracking-widest border-none shadow-sm px-3 py-1 text-[10px]">
              {product.badge}
            </Badge>
          </div>
        )}

        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 items-end opacity-0 group-hover:opacity-100 transition-opacity">
          <Badge variant="outline" className="bg-white/80 backdrop-blur-sm text-[8px] font-bold">
            SKU: {product.sku}
          </Badge>
          <div onClick={handleShareClick}>
            <ShareMenu 
              title={product.name} 
              url={productUrl} 
              className="h-8 w-8 p-0 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-primary hover:text-white border-none flex items-center justify-center"
            />
          </div>
        </div>

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 pointer-events-none" />
        
        <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <Button 
            onClick={() => onOrder(product.name, selectedSize, selectedColor)}
            className="w-full bg-zinc-900 text-white hover:bg-zinc-800 font-black uppercase tracking-widest h-14 rounded-xl shadow-2xl border-none"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Order Now
          </Button>
        </div>
      </div>

      <div className="space-y-3 px-1">
        <div className="flex justify-between items-start">
          <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">
            {product.category}
          </p>
          <div className="flex flex-wrap justify-end gap-1 max-w-[50%]">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={cn(
                  "text-[9px] font-bold px-1.5 py-0.5 border transition-colors",
                  selectedSize === size 
                    ? "bg-zinc-900 text-white border-zinc-900" 
                    : "bg-white text-zinc-400 border-zinc-200 hover:border-zinc-400"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center group/name cursor-pointer" onClick={copyToClipboard}>
            <h3 className="font-black text-xl uppercase tracking-tight text-zinc-900 group-hover:text-primary transition-colors flex items-center gap-2">
              {product.name}
              <Share2 size={14} className="opacity-0 group-hover/name:opacity-100 transition-opacity text-primary" />
            </h3>
          </div>
          <div className="flex justify-between items-center mt-1">
            <p className="text-zinc-500 font-bold text-xl tracking-tight">
              {product.price}
            </p>
            <div className="flex gap-1.5">
              {product.colors.map((color, i) => {
                const isNamedColor = !color.includes(' ');
                return (
                  <button
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedColor(color);
                    }}
                    title={color}
                    className={cn(
                      "w-4 h-4 rounded-full border transition-all",
                      selectedColor === color ? "ring-2 ring-primary ring-offset-1" : "border-zinc-200"
                    )}
                    style={{ 
                      backgroundColor: isNamedColor ? color.toLowerCase() : undefined,
                      background: !isNamedColor ? 'linear-gradient(45deg, #888, #444)' : undefined 
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-zinc-400 text-xs font-medium leading-relaxed whitespace-pre-wrap">
          {product.description}
        </p>

        {selectedColor && !selectedColor.match(/^(Black|White|Grey|Blue|Red|Green|Yellow|Pink|Purple|Brown|Orange)$/i) && (
          <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-tighter">
            Selected: {selectedColor}
          </p>
        )}
      </div>
    </motion.div>
  );
}