import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  BarChart3, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Users, 
  Clock, 
  Brain, 
  ChevronRight,
  Download,
  Activity,
  Award,
  Briefcase,
  HeartPulse,
  GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { SEO } from "../components/SEO";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const carouselSlides = [
  {
    url: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778063112991_Deployment.jpeg",
    alt: "6-Week Deployment - Systematic Upgrade for Human Capital: Weeks 1-6 covering Energy Awareness, Physical & Mental Capacity, Stability Under Load, Consistency & Rhythm, Priority & Execution, and the Commitment Session."
  },
  {
    url: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778063148449_Low_friction.jpeg",
    alt: "Low Friction, High Output - Minimal Disruption, Maximum Results. Features HR-Invisible integration with weekly 90-minute sessions and daily micro-habits."
  },
  {
    url: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778063209580_The_signature.jpeg",
    alt: "The Signature Experience - The Energy Ritual: Beyond Team Building. A 3-hour immersive Hard Reset combining Movement, Tactical Stillness, and Strategic Reflection."
  },
  {
    url: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778063235474_Impact_Audit.jpeg",
    alt: "The Impact Audit - Quantifying Shifts after the program. Measuring Focus-Hour Delta (+23%), Resilience Quotient (-28% fatigue), and Consistency Index (82% habit adoption)."
  }
];

const trainerPillars = [
  { focus: "Energy Architecture", outcome: "Moving from burnout to sustainable, high-output consistency." },
  { focus: "Pressure Testing", outcome: "Developing leadership and decision-making clarity in 'thin air' environments." },
  { focus: "Discipline Systems", outcome: "Replacing fleeting motivation with rigorous, repeatable execution rhythms." },
  { focus: "Endurance Mindset", outcome: "Cultivating the grit required for long-arc projects and organizational growth." }
];

const BROCHURE_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778230984956_The_Kinetiq_-_Fit_Perfomance_Framework_Copy.pdf";

export function CorporateWellness() {
  const handleDownload = () => {
    window.open(BROCHURE_URL, "_blank");
    toast.success("Opening program overview...");
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900 font-sans">
      <SEO 
        title="Corporate Wellness | High-Performance Systems for Teams"
        description="Transform your organization with KinetiQ-Fit's corporate wellness solutions. We install performance habits that improve energy, focus, and execution."
        keywords="corporate wellness, employee performance, team building Nairobi, business fitness, energy management at work"
      />
      
      {/* SECTION 1: HERO - Proportional and fully visible */}
      <section className="relative w-full overflow-hidden bg-white">
        <div className="relative w-full">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778061179233_Corporate_wellness_banner_redone..jpeg"
            alt="Corporate Performance Training by KinetiQ-Fit"
            className="w-full h-auto block"
          />
          {/* Subtle overlay for contrast if needed, using black/5 to avoid washing out the image content */}
          <div className="absolute inset-0 z-10 flex items-end justify-center pb-6 md:pb-12 lg:pb-16 bg-black/5">
            <div className="container px-4 mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="max-w-4xl mx-auto"
              >
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base font-black rounded-full shadow-2xl hover:scale-105 transition-all bg-primary hover:bg-primary/90 text-white" asChild>
                    <a href="#contact">Book a Discovery Session</a>
                  </Button>
                  <Button size="lg" onClick={handleDownload} className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base font-black rounded-full bg-black text-white hover:bg-zinc-900 transition-all border-none">
                    Download Program Overview <Download className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PERFORMANCE DRAIN CAROUSEL */}
      <section className="py-24 bg-zinc-50 overflow-hidden">
        <div className="container px-4 mx-auto">
          <motion.div 
            {...fadeInUp}
            className="mb-12 text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-primary text-white border-none rounded-full px-4 py-1 font-bold">INSIGHT</Badge>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none text-zinc-950">
              The Kinetiq-Fit <br />
              <span className="text-primary">Performance Framework</span>
            </h2>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6"
            >
              <a 
                href={BROCHURE_URL}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-black transition-all group px-6 py-2 rounded-full bg-white shadow-sm border border-zinc-100 hover:shadow-md"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                <span className="uppercase tracking-tight text-sm">Download programme overview.</span>
              </a>
            </motion.div>
          </motion.div>

          <Carousel 
            plugins={[Autoplay({ delay: 6000, stopOnInteraction: false })]}
            className="w-full max-w-5xl mx-auto px-4 md:px-0"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent>
              {carouselSlides.map((slide, index) => (
                <CarouselItem key={index}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl bg-white border border-zinc-200 aspect-[16/9] flex items-center justify-center"
                  >
                    <img 
                      src={slide.url} 
                      alt={slide.alt} 
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* Nav buttons always visible on desktop for better UX with multiple slides */}
            <div className="hidden md:flex">
              <CarouselPrevious className="-left-12 lg:-left-20 bg-white hover:bg-primary hover:text-white border-zinc-200" />
              <CarouselNext className="-right-12 lg:-right-20 bg-white hover:bg-primary hover:text-white border-zinc-200" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* SECTION 3: THE INSIGHT */}
      <section className="py-24 bg-white border-y border-zinc-100">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              HOW PERFORMANCE ACTUALLY WORKS
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Energy", desc: "Capacity to work", icon: <Zap className="w-8 h-8" />, detail: "Energy \u2192 Capacity to work" },
              { title: "Focus", desc: "Quality of attention", icon: <Target className="w-8 h-8" />, detail: "Focus \u2192 Quality of attention" },
              { title: "Execution", desc: "Results delivered", icon: <Activity className="w-8 h-8" />, detail: "Execution \u2192 Results delivered" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2rem] bg-zinc-50 border border-zinc-100 text-center hover:bg-zinc-950 hover:text-white transition-all group duration-500"
              >
                <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-zinc-500 group-hover:text-zinc-300 font-medium text-lg italic">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center max-w-2xl mx-auto bg-zinc-950 text-white p-12 rounded-[2.5rem] shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
            <p className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4">
              Same hours. Different output.
            </p>
            <p className="text-zinc-400 font-medium text-lg uppercase tracking-widest">
              The difference is how your system operates.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE SOLUTION */}
      <section className="py-24 bg-zinc-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Activity className="w-full h-full text-white" />
        </div>
        
        <div className="container px-4 mx-auto relative z-10">
          <motion.div {...fadeInUp} className="max-w-4xl mb-16">
            <h2 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter mb-4 text-white leading-[0.9]">
              Solution
            </h2>
            <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-8 text-white">
              THE KINETIQ-FIT CORPORATE <br />
              PERFORMANCE SYSTEM
            </h3>
            <p className="text-xl md:text-2xl text-white font-medium max-w-2xl">
              A 6-week structured system designed to install performance habits.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h3 className="text-2xl font-black uppercase tracking-tight border-b border-white/10 pb-4 text-white">What your team will actually do:</h3>
              <div className="space-y-6">
                {[
                  { text: "Use 3-minute energy reset protocols during the workday", icon: <Clock /> },
                  { text: "Work in 60\u201390-minute focus blocks to improve output", icon: <Target /> },
                  { text: "Apply breathing techniques to maintain control under pressure", icon: <Brain /> },
                  { text: "Track energy, focus, and execution daily", icon: <BarChart3 /> }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="flex-shrink-0 p-4 bg-white/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <p className="text-lg md:text-xl font-medium text-white group-hover:text-white transition-colors">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="p-12 md:p-16 rounded-[3.5rem] bg-primary flex flex-col items-center text-center shadow-2xl relative z-10">
                <ShieldCheck className="w-20 h-20 mb-8 text-zinc-950" />
                <h4 className="text-3xl md:text-4xl font-black uppercase leading-[1.1] text-white">
                  This is not a fitness programme. <br />
                  <span className="text-zinc-950">It is a performance system.</span>
                </h4>
              </div>
              <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: THE 6-WEEK JOURNEY */}
      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-primary text-primary font-black px-4 py-1 uppercase tracking-widest">The Timeline</Badge>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">FROM | AWARENESS | EXECUTION | IDENTITY</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { week: "Week 1", title: "Diagnostic", desc: "Identify energy leaks and performance gaps", quote: "This is a performance audit, not motivation." },
              { week: "Week 2", title: "Capacity", desc: "Build energy systems and eliminate fatigue cycles", quote: "Introduces daily reset protocols" },
              { week: "Week 3", title: "Control Under Pressure", desc: "Maintain clarity and decision quality under stress", quote: "Breathing-based control system" },
              { week: "Week 4", title: "Consistency & Rhythm", desc: "Turn habits into automatic systems", quote: "Consistency is built through structure." },
              { week: "Week 5", title: "Execution", desc: "Focus on high-impact work", quote: "You are paid for impact, not activity." },
              { week: "Week 6", title: "Performance & Identity", desc: "Lock in discipline and performance standards", quote: "Transition from program \u2192 personal system" }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-8 rounded-[2.5rem] bg-zinc-50 border border-zinc-100 flex flex-col h-full hover:bg-zinc-950 hover:text-white transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="text-primary font-black uppercase tracking-widest bg-primary/10 group-hover:bg-primary group-hover:text-white px-3 py-1 rounded-full text-xs transition-colors">
                    {step.week}
                  </div>
                  <div className="text-zinc-300 group-hover:text-zinc-800 transition-colors">
                    <Activity size={24} />
                  </div>
                </div>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">{step.title}</h4>
                <p className="text-zinc-600 group-hover:text-zinc-400 font-medium mb-8 flex-grow leading-relaxed">
                  {step.desc}
                </p>
                <div className="bg-white group-hover:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 group-hover:border-zinc-800 transition-colors">
                  <p className="italic text-sm font-bold text-zinc-900 group-hover:text-primary">
                    "{step.quote}"
                  </p>
                </div>
              </motion.div>
            ))}

            {/* TEAM EXPERIENCE BOX - Added after week 6 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="group relative p-8 rounded-[2.5rem] bg-white text-zinc-950 border border-zinc-200 flex flex-col h-full hover:border-primary/50 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-primary font-black uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full text-xs">
                  Bonus
                </div>
                <div className="text-primary">
                  <Users size={24} />
                </div>
              </div>
              <h4 className="text-2xl font-black uppercase tracking-tight mb-1">THE TEAM EXPERIENCE</h4>
              <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-[0.2em] mb-6">From individual discipline to team performance</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <p className="text-primary font-black text-[10px] uppercase mb-3 tracking-widest border-l-2 border-primary pl-2">The Experience</p>
                  <ul className="text-sm space-y-2 text-zinc-700">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full" /> Structured physical team challenges</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full" /> Load-sharing and coordination</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full" /> Execution under controlled fatigue</li>
                  </ul>
                </div>
                <div>
                  <p className="text-primary font-black text-[10px] uppercase mb-3 tracking-widest border-l-2 border-primary pl-2">What it builds:</p>
                  <ul className="text-sm space-y-2 text-zinc-700">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full" /> Communication under pressure</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full" /> Accountability</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full" /> Trust</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 bg-zinc-50 p-6 rounded-2xl border border-zinc-200 group-hover:border-primary/30 transition-colors">
                <p className="italic text-sm font-bold text-primary text-center">
                  "How your team moves is <br className="hidden sm:block" /> how your team performs."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4.5: TRAINER - REPOSITIONED AFTER TIMELINE */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <motion.div 
              className="lg:w-5/12 w-full sticky top-24"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] scale-95 group-hover:scale-100 transition-transform duration-700 -z-10" />
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778833582782_Kaps_Profile.jpeg" 
                  alt="Kapere Ndege - Lead Performance Architect" 
                  className="w-full h-auto rounded-[2rem] shadow-2xl border border-zinc-100" 
                />
              </div>
            </motion.div>

            <div className="lg:w-7/12 w-full space-y-12">
              <motion.div {...fadeInUp}>
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl font-black text-primary uppercase tracking-tighter leading-none">
                    Kapere Ndege
                  </h3>
                  <p className="text-lg font-bold text-zinc-500 uppercase tracking-widest">
                    MD & Lead Performance Architect | KINETIQ-FIT Energy System
                  </p>
                </div>
                <div className="mt-8 space-y-6 text-zinc-800 text-lg leading-relaxed font-medium">
                  <p>
                    Kapere Ndege is a performance strategist and endurance leader whose methodology was forged in the friction between high-stakes corporate operations and the relentless demands of the "University of Life." He does not trade in polished theory; he builds systems designed to survive real-world pressure.
                  </p>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
                <h4 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-zinc-900 mb-4">
                  <Briefcase className="text-primary w-6 h-6" /> The Background
                </h4>
                <p className="text-zinc-700 leading-relaxed font-medium">
                  With over 16 years of experience in business development, sales leadership, and operational performance, Kapere Ndege has navigated the complex landscapes of banking, media, cybersecurity and solar energy. However, his true expertise wasn't earned in boardrooms alone—it was hardened through the volatility of failed ventures, financial recovery, and the grit required to rebuild after being fired and facing burnout.
                </p>
                <p className="mt-4 text-zinc-700 leading-relaxed font-medium">
                  These seasons of reinvention transformed his understanding of human output. He realized that sustainable success isn't about motivational hype—it is an energy management problem.
                </p>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
                <h4 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-zinc-900 mb-4">
                  <HeartPulse className="text-primary w-6 h-6" /> The KINETIQ-FIT Philosophy
                </h4>
                <p className="text-zinc-700 leading-relaxed font-medium mb-6">
                  As the architect of the KINETIQ-FIT Energy System, Kapere Ndege has codified a practical framework for discipline and resilience. The system moves beyond traditional fitness, treating movement and endurance as the primary tools for sharpening mental clarity, operational rhythm, and leadership under pressure.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <p className="font-black text-sm uppercase text-zinc-900 mb-2">Operational Discipline</p>
                    <p className="text-sm text-zinc-600 font-medium">Applying high-precision corporate frameworks to personal habits.</p>
                  </div>
                  <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <p className="font-black text-sm uppercase text-zinc-900 mb-2">Endurance Culture</p>
                    <p className="text-sm text-zinc-600 font-medium">Using physical struggle as a laboratory for mental resilience.</p>
                  </div>
                  <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <p className="font-black text-sm uppercase text-zinc-900 mb-2">Calm Strength</p>
                    <p className="text-sm text-zinc-600 font-medium">Maintaining executive function and focus when environments become chaotic.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.3 }}>
                <h4 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-zinc-900 mb-4">
                  <Target className="text-primary w-6 h-6" /> Core Mandate
                </h4>
                <p className="text-zinc-700 leading-relaxed font-medium italic border-l-4 border-primary pl-6 py-2 bg-zinc-50/50">
                  "Real performance is not built when life is comfortable. It is engineered through the deliberate cycle of pressure, discipline, recovery, and repetition."
                </p>
                <p className="mt-6 text-zinc-700 leading-relaxed font-medium">
                  Today, Kapere Ndege leads KINETIQ-FIT as a movement for those who prioritize execution over excuses. He helps individuals and organizations move past "peak performance" (which is often fleeting) toward Sustainable Performance, a state built on the four pillars of Community, Wellness, Discipline and Authentic Style.
                </p>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
                <h4 className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-zinc-900 mb-6">
                  <GraduationCap className="text-primary w-6 h-6" /> Key Pillars of Expertise
                </h4>
                <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-zinc-900 text-white">
                        <th className="p-4 font-black uppercase tracking-widest text-xs">Strategic Focus</th>
                        <th className="p-4 font-black uppercase tracking-widest text-xs">Operational Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {trainerPillars.map((pillar, i) => (
                        <tr key={i} className="bg-white hover:bg-zinc-50 transition-colors">
                          <td className="p-4 text-sm font-black text-zinc-900 uppercase tracking-tight">{pillar.focus}</td>
                          <td className="p-4 text-sm text-zinc-600 font-medium leading-relaxed">{pillar.outcome}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW IT WORKS (DELIVERY) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-0 bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-zinc-100">
              <div className="p-12 md:p-16 bg-zinc-950 text-white relative">
                <div className="absolute top-0 left-0 w-24 h-24 bg-primary/20 blur-[60px] rounded-full -translate-x-12 -translate-y-12" />
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-12 leading-none relative z-10">
                  <span className="text-white">HIGH IMPACT.</span>
                </h2>
                
                <div className="space-y-12 relative z-10">
                  <div>
                    <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-6 border-b border-white/20 pb-2 w-fit">Weekly</h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <CheckCircle2 className="text-white w-6 h-6 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-xl uppercase tracking-tight">90-minute guided sessions</p>
                          <p className="text-white/80 italic mt-1 font-medium">Practical + physical + cognitive integration</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-6 border-b border-white/20 pb-2 w-fit">Daily</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { text: "3 energy resets", icon: <Zap size={18} /> },
                        { text: "1 focus block", icon: <Target size={18} /> },
                        { text: "Simple tracking", icon: <BarChart3 size={18} /> }
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                          <span className="text-white">{item.icon}</span>
                          <span className="font-bold text-sm uppercase tracking-tight">{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="p-12 md:p-16 flex flex-col justify-center bg-white">
                <h3 className="text-2xl font-black uppercase tracking-tight mb-10 text-zinc-950 border-l-4 border-primary pl-6">Designed for:</h3>
                <div className="space-y-4">
                  {[
                    "Minimal disruption",
                    "Immediate workplace application",
                    "Fast behavioural change"
                  ].map((text, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-zinc-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <ArrowRight size={20} />
                      </div>
                      <span className="text-xl font-black uppercase tracking-tight text-zinc-800">{text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: TRANSFORMATION */}
      <section className="py-24 bg-zinc-50 overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">TRANSFORMATION</h2>
            <p className="text-xl text-zinc-500 font-medium uppercase tracking-widest italic">From Busy Teams to High-Performance Teams</p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200 rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="bg-zinc-50 p-12 md:p-16 relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <XCircle className="w-48 h-48" />
              </div>
              <h4 className="text-2xl font-black uppercase tracking-tight mb-10 flex items-center gap-4 text-red-600">
                <XCircle className="w-8 h-8" /> Before
              </h4>
              <ul className="space-y-6">
                {[
                  "Reactive work", 
                  "Energy crashes", 
                  "Constant distractions", 
                  "Low execution quality"
                ].map((item, i) => (
                  <li key={i} className="text-xl font-medium text-zinc-600 flex items-center gap-5">
                    <span className="w-3 h-3 bg-red-200 rounded-full border border-red-300" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-zinc-950 p-12 md:p-16 text-white relative">
              <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Zap className="w-48 h-48 text-primary" />
              </div>
              <h4 className="text-2xl font-black uppercase tracking-tight mb-10 flex items-center gap-4 text-white relative z-10">
                <CheckCircle2 className="w-8 h-8 text-white" /> After
              </h4>
              <ul className="space-y-6 relative z-10">
                {[
                  "Structured work systems", 
                  "Consistent energy", 
                  "Deep focus capability", 
                  "High-impact output"
                ].map((item, i) => (
                  <li key={i} className="text-xl font-bold text-white flex items-center gap-5 group">
                    <span className="w-3 h-3 bg-white rounded-full group-hover:scale-150 transition-transform duration-300" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-20 text-center max-w-4xl mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-4xl font-black uppercase tracking-tight leading-tight italic"
            >
              "We don't increase effort. <span className="text-primary bg-zinc-950 px-4 py-1 text-white inline-block">We improve how effort is applied.</span>"
            </motion.p>
          </div>
        </div>
      </section>

      {/* SECTION 8: MEASURABLE IMPACT */}
      <section className="py-24 bg-zinc-950 text-white relative">
        <div className="container px-4 mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <Badge className="mb-6 bg-primary text-white font-bold px-4 py-1 rounded-full uppercase tracking-widest">KPIs & Metrics</Badge>
              <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-10 leading-none">
                WHAT WE <br />
                <span className="text-white">TRACK</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6 mb-12">
                {[
                  { label: "Participation Rate", icon: <Users /> },
                  { label: "Engagement Score", icon: <Award /> },
                  { label: "Consistency Index", icon: <Activity /> },
                  { label: "Session Completion", icon: <CheckCircle2 /> }
                ].map((item, i) => (
                  <div key={i} className="p-6 md:p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 group">
                    <div className="text-white mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                    <p className="font-bold uppercase tracking-tight text-sm md:text-base leading-tight">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 md:p-20 rounded-[4rem] text-zinc-900 shadow-3xl"
            >
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-12 border-b-2 border-zinc-100 pb-6 text-zinc-950">What improves:</h3>
              <ul className="space-y-8">
                {[
                  { title: "Decision quality", icon: <Brain className="text-primary w-8 h-8" /> },
                  { title: "Productivity", icon: <Zap className="text-primary w-8 h-8" /> },
                  { title: "Energy consistency", icon: <Activity className="text-primary w-8 h-8" /> },
                  { title: "Team engagement", icon: <Users className="text-primary w-8 h-8" /> }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-8 group">
                    <div className="p-4 bg-zinc-50 rounded-2xl group-hover:bg-primary/10 transition-colors duration-300">{item.icon}</div>
                    <span className="text-xl md:text-2xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">{item.title}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 10: TESTIMONIALS */}
      <section className="py-24 bg-white border-y border-zinc-200">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">WHAT PARTICIPANTS SAY</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "This program changed how I work, not just how I move.",
              "I am more focused, more structured, and more consistent.",
              "I no longer negotiate with effort—I execute."
            ].map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-12 bg-zinc-50 rounded-[3rem] shadow-xl border border-zinc-100 flex flex-col justify-center relative overflow-hidden group hover:bg-zinc-950 transition-all duration-500"
              >
                <div className="mb-8 text-primary group-hover:scale-110 transition-transform duration-300">
                  <Activity size={40} />
                </div>
                <p className="text-xl md:text-2xl font-bold text-zinc-800 leading-relaxed italic relative z-10 group-hover:text-white transition-colors duration-500">
                  "{text}"
                </p>
                <div className="absolute -bottom-4 -right-4 opacity-5 text-zinc-950 group-hover:text-white transition-colors duration-500">
                  <Activity size={120} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: HOW TO START */}
      <section id="contact" className="py-24 bg-zinc-50">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Badge className="mb-4 bg-zinc-100 text-zinc-500 font-bold uppercase px-4 py-1 rounded-full">Ready to begin?</Badge>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">IMPLEMENTATION OPTIONS</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="rounded-[3.5rem] border border-zinc-100 shadow-2xl overflow-hidden group flex flex-col hover:border-zinc-200 transition-all duration-500">
              <div className="p-12 md:p-16 flex flex-col h-full bg-zinc-50 group-hover:bg-white transition-colors duration-500">
                <Badge className="w-fit mb-8 bg-zinc-200 text-zinc-600 border-none px-4 py-1 font-black uppercase tracking-widest text-[10px]">PILOT PROGRAM</Badge>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-10 text-zinc-950">Pilot Program</h3>
                <ul className="space-y-5 mb-14 flex-grow">
                  <li className="flex items-center gap-4 font-bold text-xl text-zinc-700"><CheckCircle2 className="text-primary flex-shrink-0" /> 6 weeks</li>
                  <li className="flex items-center gap-4 font-bold text-xl text-zinc-700"><CheckCircle2 className="text-primary flex-shrink-0" /> 10–50 employees</li>
                  <li className="flex items-center gap-4 font-bold text-xl text-zinc-700"><CheckCircle2 className="text-primary flex-shrink-0" /> KPI tracking</li>
                </ul>
                <Button size="lg" className="w-full h-20 rounded-full font-black uppercase tracking-wider bg-zinc-950 hover:bg-primary hover:text-white text-white transition-all transform group-hover:scale-105 shadow-xl" asChild>
                  <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                    Start Pilot <ChevronRight className="ml-2" />
                  </a>
                </Button>
              </div>
            </Card>

            <Card className="rounded-[3.5rem] border-none shadow-2xl overflow-hidden bg-black text-white group flex flex-col relative transform transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Zap className="w-64 h-64 text-white" />
              </div>
              <div className="p-12 md:p-16 flex flex-col h-full relative z-10">
                <Badge className="w-fit mb-8 bg-black text-white border border-white/20 px-4 py-1 font-black uppercase tracking-widest text-[10px]">FULL SCALE</Badge>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-10 text-white">Full Rollout</h3>
                <ul className="space-y-5 mb-14 flex-grow">
                  <li className="flex items-center gap-4 font-bold text-xl text-white"><CheckCircle2 className="text-white flex-shrink-0" /> Multi-team deployment</li>
                  <li className="flex items-center gap-4 font-bold text-xl text-white"><CheckCircle2 className="text-white flex-shrink-0" /> Integrated reporting</li>
                  <li className="flex items-center gap-4 font-bold text-xl text-white"><CheckCircle2 className="text-white flex-shrink-0" /> Dedicated management</li>
                </ul>
                <Button size="lg" className="w-full h-20 rounded-full font-black uppercase tracking-wider bg-white hover:bg-zinc-200 text-black transition-all transform group-hover:scale-105 shadow-2xl shadow-white/10" asChild>
                  <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                    Book Discovery <ChevronRight className="ml-2" />
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 12: FINAL CLOSE */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <Activity className="w-[800px] h-[800px]" />
        </div>
        
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div {...fadeInUp} className="max-w-5xl mx-auto">
            <h2 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-10 leading-[0.85]">
              BUILD A TEAM THAT <br />
              PERFORMS <br />
              CONSISTENTLY
            </h2>
            
            <div className="space-y-4 mb-16">
              <p className="text-2xl md:text-4xl font-black uppercase tracking-tight text-zinc-950 leading-none">
                High performance is not accidental.
              </p>
              <p className="text-xl md:text-3xl font-bold italic text-white/90 uppercase tracking-widest">
                It is built through structure and discipline.
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-10">
              <div className="flex flex-col items-center">
                <h3 className="text-5xl md:text-7xl font-black tracking-[0.2em] uppercase mb-2">KINETIQ-FIT</h3>
                <div className="h-1.5 w-full bg-zinc-950 rounded-full mb-3" />
                <p className="text-lg md:text-2xl font-black uppercase tracking-[0.5em] text-zinc-950">Calm Strength + Grit</p>
              </div>
              <motion.p 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl md:text-5xl font-black tracking-tighter text-zinc-950 border-y-4 border-zinc-950 py-4 px-10"
              >
                #TheTribeThatMoves
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}