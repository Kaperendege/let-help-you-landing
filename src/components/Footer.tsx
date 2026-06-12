import { Instagram, Facebook, MessageCircle, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex flex-col items-start gap-1 mb-8 group">
              <div className="flex items-center justify-center overflow-hidden mb-2">
                <img
                  src="https://kinetiq-fit.sites.repaint.com/kinetiq-fit-logo.jpeg"
                  alt="KinetiQ Fit"
                  className="max-w-[180px] w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                />
              </div>
              <span className="font-black text-sm tracking-[0.2em] uppercase">KINETIQ-FIT | LIFE MOVES. SO DO I.</span>
            </Link>
            <p className="text-zinc-400 mb-2 leading-relaxed max-w-sm font-bold">
              The Tribe That Moves
            </p>
            <p className="text-zinc-500 mb-8 text-sm leading-relaxed max-w-sm">
              Calm Strength | Grit | Movement | Community
            </p>
            <div className="flex gap-4">
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="https://instagram.com/kineti.qfit" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com/KinetiQ-Fit" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                <Twitter size={20} className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white uppercase tracking-wider">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/about-us" className="text-zinc-400 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/programmes" className="text-zinc-400 hover:text-primary transition-colors">Programmes</Link></li>
              <li><Link to="/armoury" className="text-zinc-400 hover:text-primary transition-colors">Armoury</Link></li>
              <li><Link to="/events" className="text-zinc-400 hover:text-primary transition-colors">Events</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white uppercase tracking-wider">Connect</h4>
            <ul className="space-y-4">
              <li><Link to="/blog" className="text-zinc-400 hover:text-primary transition-colors">Movement Journal</Link></li>
              <li><Link to="/gallery" className="text-zinc-400 hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-zinc-400 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Stay in Motion */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white uppercase tracking-wider">Stay in Motion</h4>
            <ul className="space-y-4 text-zinc-400">
              <li className="flex flex-col gap-1">
                <span className="text-primary font-bold text-xs uppercase tracking-wider">WhatsApp</span>
                <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors text-sm break-all">https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary font-bold text-xs uppercase tracking-wider">Instagram</span>
                <a href="https://instagram.com/kineti.qfit" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors text-sm">kineti.qfit</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary font-bold text-xs uppercase tracking-wider">Facebook</span>
                <a href="https://facebook.com/KinetiQ-Fit" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors text-sm">KinetiQ-Fit</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary font-bold text-xs uppercase tracking-wider">TikTok</span>
                <span className="text-sm">Coming Soon</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm">
            &copy; {currentYear} KinetiQ Fit. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-zinc-500 text-sm">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}