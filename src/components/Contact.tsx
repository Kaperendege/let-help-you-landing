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

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [programme, setProgramme] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      programme: programme,
      _subject: `New Contact Form Submission: ${formData.get("subject")}`,
      _template: "table"
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/tribe@kinetiq-fit.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        toast.success("Message sent! We'll get back to you shortly.");
        (e.target as HTMLFormElement).reset();
        setProgramme("");
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-white overflow-hidden pb-24 pt-16">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Info */}
            <div className="lg:w-1/3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="text-muted-foreground text-lg mb-10">
                  Reach out and we'll help you start your movement journey.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Call Us</h4>
                      <p className="text-muted-foreground">+254 724 436800</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-muted-foreground">tribe@kinetiq-fit.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Location</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        View Park Towers, 17TH Floor,<br />
                        Monrovia Street Nairobi, Kenya.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-12">
                  <a href="https://instagram.com/kineti.qfit" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="https://facebook.com/KinetiQ-Fit" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Facebook size={20} />
                  </a>
                  <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <MessageCircle size={20} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-secondary/30 p-8 md:p-12 rounded-3xl border border-border"
              >
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Full Name</label>
                    <Input name="name" placeholder="Jane Doe" required className="bg-white border-none h-12 px-4 shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Email Address</label>
                    <Input name="email" type="email" placeholder="jane@example.com" required className="bg-white border-none h-12 px-4 shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Subject</label>
                    <Input name="subject" placeholder="How can we help?" required className="bg-white border-none h-12 px-4 shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Interested Programme</label>
                    <Select value={programme} onValueChange={setProgramme} required>
                      <SelectTrigger className="bg-white border-none h-12 px-4 shadow-sm">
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
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold ml-1">Message</label>
                    <Textarea name="message" placeholder="Tell us more about your movement goals..." required className="bg-white border-none min-h-[150px] p-4 shadow-sm" />
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <Button type="submit" className="w-full h-14 text-lg font-bold rounded-xl" disabled={loading}>
                      {loading ? "Sending..." : (
                        <>Send Message <Send className="ml-2 h-5 w-5" /></>
                      )}
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}