import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { SEO } from "../components/SEO";

export function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [programme, setProgramme] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      programme: programme,
      recipient: "tribe@kinetiq-fit.com"
    };

    console.log("Form submission to tribe@kinetiq-fit.com:", data);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent! We'll get back to you shortly.");
      (e.target as HTMLFormElement).reset();
      setProgramme("");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Contact Us | Join the Tribe"
        description="Get in touch with KinetiQ-Fit. Visit our office at View Park Towers or send us a message to learn more about our programmes."
        keywords="contact KinetiQ-Fit, fitness community Nairobi, join movement tribe, gym inquiry Kenya"
        type="business"
      />
      {/* Banner Section - Resized and text removed as per request */}
      <div className="relative h-[60vh] md:h-[85vh] w-full pt-20">
        <div className="absolute inset-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777484696536_Contact_Us_page_phote_New.jpeg" 
            alt="Contact KinetiQ-Fit movement community" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-50 shadow-sm flex items-center justify-center text-primary flex-shrink-0 border border-zinc-100">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xl uppercase tracking-tight mb-2">Office Location</h4>
                    <address className="text-zinc-500 text-lg leading-relaxed not-italic">
                      View Park Towers, 17TH Floor,<br />
                      Monrovia Street Nairobi, Kenya.
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-50 shadow-sm flex items-center justify-center text-primary flex-shrink-0 border border-zinc-100">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xl uppercase tracking-tight mb-2">Email</h4>
                    <p className="text-zinc-500 text-lg">tribe@kinetiq-fit.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-50 shadow-sm flex items-center justify-center text-primary flex-shrink-0 border border-zinc-100">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xl uppercase tracking-tight mb-2">Call Us</h4>
                    <p className="text-zinc-500 text-lg">+254 724 436800</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex gap-4">
                <a href="https://instagram.com/kineti.qfit" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://facebook.com/KinetiQ-Fit" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
                <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <MessageCircle size={20} />
                </a>
              </div>
            </motion.div>

            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <div className="bg-zinc-50 p-8 md:p-12 rounded-[2.5rem] border border-zinc-100">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-zinc-400 ml-1">Full Name</label>
                    <Input 
                      name="name"
                      placeholder="Jane Doe" 
                      required 
                      className="bg-white border-zinc-100 h-14 px-5 focus:ring-primary/20 rounded-xl" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-zinc-400 ml-1">Email Address</label>
                    <Input 
                      name="email"
                      type="email" 
                      placeholder="jane@example.com" 
                      required 
                      className="bg-white border-zinc-100 h-14 px-5 focus:ring-primary/20 rounded-xl" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-zinc-400 ml-1">Interested Programme</label>
                    <Select value={programme} onValueChange={setProgramme} required>
                      <SelectTrigger className="bg-white border-zinc-100 h-14 px-5 focus:ring-primary/20 rounded-xl">
                        <SelectValue placeholder="Select a programme" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Fitness Events & Adventure">Fitness Events & Adventure</SelectItem>
                        <SelectItem value="Sports Events & Adventure">Sports Events & Adventure</SelectItem>
                        <SelectItem value="Corporate Wellness">Corporate Wellness</SelectItem>
                        <SelectItem value="Athleisure & Gear">Athleisure & Gear</SelectItem>
                        <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-zinc-400 ml-1">Subject</label>
                    <Input 
                      name="subject"
                      placeholder="How can we help?" 
                      required 
                      className="bg-white border-zinc-100 h-14 px-5 focus:ring-primary/20 rounded-xl" 
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-zinc-400 ml-1">Message</label>
                    <Textarea 
                      name="message"
                      placeholder="Tell us more about your movement goals..." 
                      required 
                      className="bg-white border-zinc-100 min-h-[160px] p-5 focus:ring-primary/20 rounded-xl" 
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Button 
                      type="submit" 
                      className="w-full h-16 text-lg font-black uppercase tracking-widest rounded-xl shadow-xl hover:shadow-primary/20 transition-all" 
                      disabled={loading}
                    >
                      {loading ? "Sending..." : (
                        <>Send Message <Send className="ml-2 h-5 w-5" /></>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}