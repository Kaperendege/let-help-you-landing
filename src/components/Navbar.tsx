import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Our Programmes", href: "/programmes" },
  { name: "Corporate Wellness", href: "/corporate-wellness" },
  { name: "KINETIQ-FIT Cart", href: "/kinetiq-fit-cart" },
  { name: "Movement Journal", href: "/blog" },
  { name: "Armoury", href: "/armoury" },
  { 
    name: "Events", 
    href: "#",
    subLinks: [
      { name: "Active Events", href: "/events/upcoming" },
      { name: "Past Events", href: "/events/past" },
    ]
  },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link 
          to="/" 
          className="flex items-center group"
          onClick={() => window.scrollTo(0, 0)}
        >
          <div className="flex items-center justify-center overflow-hidden">
            <img
              src="https://kinetiq-fit.sites.repaint.com/kinetiq-fit-logo.jpeg"
              alt="KinetiQ Fit"
              className="max-w-[140px] w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
            />
          </div>
        </Link>

        {/* Desktop Nav */}{" "}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            link.subLinks ? (
              <DropdownMenu key={link.name}>
                <DropdownMenuTrigger className={`text-sm font-semibold flex items-center gap-1 outline-none transition-colors ${
                  scrolled ? "text-muted-foreground hover:text-primary" : "text-white/80 hover:text-white"
                }`}>
                  {link.name} <ChevronDown size={14} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {link.subLinks.map((sub) => (
                    <DropdownMenuItem key={sub.name} asChild>
                      <Link to={sub.href} className="w-full cursor-pointer">
                        {sub.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-semibold transition-colors ${
                  scrolled ? "text-muted-foreground hover:text-primary" : "text-white/80 hover:text-white"
                }`}
                onClick={handleLinkClick}
              >
                {link.name}
              </Link>
            )
          ))}
          <Button size="sm" asChild className="font-bold">
            <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
              Join Tribe
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`${scrolled || isOpen ? "text-foreground" : "text-white"} lg:hidden`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col">
                  {link.subLinks ? (
                    <>
                      <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-4 mb-2 px-2">
                        {link.name}
                      </div>
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="text-lg font-medium text-foreground py-2 px-2 hover:bg-muted rounded-md transition-colors"
                          onClick={handleLinkClick}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-lg font-medium text-foreground py-3 border-b border-border/50 px-2"
                      onClick={handleLinkClick}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="flex gap-4 pt-4 pb-2">
                <Button className="flex-1 h-12 text-lg font-bold" asChild>
                  <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                    Join Tribe
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}