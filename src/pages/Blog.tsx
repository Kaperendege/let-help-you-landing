import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ArrowRight, ArrowLeft, MapPin, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { ShareMenu } from "@/components/ShareMenu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SEO } from "../components/SEO";

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: React.ReactNode;
  category: string;
  date: string;
  author: string;
  designation: string;
  image: string;
  metaDescription?: string;
}

const AUTHOR_IMAGE_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777622354928_Kaps_passport_for_Blog_.jpeg";
const COMMITMENT_RUN_SLUG = 'the-commitment-run-forest-silence';
const HUNGER_SCAM_SLUG = 'the-great-urban-hunger-scam';
const CHAIRS_SLUG = 'body-was-never-designed-for-chairs';
const BYPASS_RECAP_SLUG = 'eastern-bypass-recap';
const MILES_HOPE_SLUG = 'miles-hope-2025-tour';
const RUNNING_TO_READ_SLUG = 'running-to-read-village';
const FLYING_WHEELS_SLUG = 'flying-wheels-grounded-grit';
const STANCHART_SLUG = 'stanchart-nairobi-marathon-2025';

const shouldShowPhotos = (slug: string) => 
  slug === COMMITMENT_RUN_SLUG || 
  slug === HUNGER_SCAM_SLUG || 
  slug === CHAIRS_SLUG ||
  slug === BYPASS_RECAP_SLUG ||
  slug === MILES_HOPE_SLUG ||
  slug === RUNNING_TO_READ_SLUG ||
  slug === FLYING_WHEELS_SLUG ||
  slug === STANCHART_SLUG;

const posts: Post[] = [
  {
    slug: "the-commitment-run-forest-silence",
    title: "The Commitment Run: Where Gritty Feet Met The Forest Silence",
    excerpt: "Forget the 'This Is My Year' hullabaloo posts and the January resolutions that wither faster than a paycheck in January. At KinetiQ-Fit, we don't do resolutions; we do commitments.",
    metaDescription: "The Commitment Run at Ngong Road Sanctuary Forest. At KinetiQ-Fit, we don't do resolutions; we do commitments.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            Forget the "This Is My Year" hullabaloo posts and the January resolutions that wither faster than a pay check in January. At KinetiQ-Fit, we don't do resolutions; we do commitments. 
          </p>
          <p className="text-zinc-600 leading-relaxed">
            We track our targets weekly to ensure that when comfort kicks in and excuses take centre stage, we are still moving and ahead of time. That's why we built the 2026 challenge to ensure we stay accountable throughout the year.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Recently, on 25th April 2026, we took the Tribe where the "beeps and peeps" of city traffic and boda bodas couldn't reach, away from the noise, the hustle and bustles of running on the tarmac with crazy motorists and unforgiving boda bodas: the Ngong Road Sanctuary Forest. It was the first check-point of our three-part physical series, and let's just say nature has a way of checking your ego at the trailhead.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Why the Wild, Why The Forest?</h3>
          <p className="text-zinc-600 leading-relaxed">
            People ask, "Why the forest?". It's simple. In the forest, you find a level of mental clarity and peace that doesn't exist on the tarmac. You reconnect with yourself while meeting your "cousins"—the monkeys and baboons—and realize that if God had forgotten to make you human, you'd still be surviving out here as a chimp only without Instagram and tiktok accounts but still breathing anyway. Either way, you're covered.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            For me, the forest is where every good idea for KinetiQ-Fit was born. It's a place where the trees whisper in joy and the world's craziness simply fades away and that unmatched peace of mind checks in, I love it in the forest. If I had to choose between a beachfront and a lush forest house, you already know my answer—as long as there is a Land Rover Defender, internet, and a road that stays as rugged as possible in the equation, I am game!
          </p>
        </div>

        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-xl my-12 group">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777473460596_Body_photo_for_comittment_blog.jpeg" 
            alt="The KinetiQ-Fit Tribe navigating the forest trails"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="text-white text-xs font-black uppercase tracking-[0.3em]">The Tribe in the Wild</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Real-World Grit (and a few Mercedes)</h3>
          <p className="text-zinc-600 leading-relaxed">
            The planning was "aviation-grade perfect" in my head until reality hit. The Ngong Road Sanctuary isn't exactly permanently mapped, so we had to mark the trails ourselves to ensure no one vanished into the greenery like I once did.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Then there was the "Mercedes incident." One Tribe member called to ask if there was a VIP parking spot for Mercedes-Benz only. I told him yes: right in between the monkeys, trees and chirping birds. Naturally, a stalled car soon turned the morning into an unplanned "Adventure Series" before we even flagged off. We managed to ease that off and continued with the flawless check in.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Run: No Shortcuts, Just Adventure</h3>
          <p className="text-zinc-600 leading-relaxed">
            We flagged off twelve minutes late—hey, it's a forest, not a boardroom.
          </p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
              <p className="text-zinc-600 leading-relaxed">
                <strong>The "Lost and Found":</strong> Within minutes, Jeff was back at the start, sweating and wondering why 15km felt so short. He was lost. I sent him back immediately with a simple but clear instruction: Read the markings.
              </p>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
              <p className="text-zinc-600 leading-relaxed">
                <strong>Weathering the Storm:</strong> We heard the ngurumo wa radi (thunder) and the weather man predicted heavy rains, but we put in a prayer and the skies held.
              </p>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Gen Zs & Alphas moments: From Survival to Celebration</h3>
          <p className="text-zinc-600 leading-relaxed">
            It melted my heart to see the children hitting the trails alongside the adults. For me, seeing them in the forest isn't just about fitness; it's a full-circle moment.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Growing up in the village was a different world. Back then, we weren't "exercising"—we were simply in a constant state of motion. We were constantly running away from trouble, running to or from a fight, chasing after cows, or sprinting after vehicles for 'osuoyo'.
          </p>
          <p className="text-zinc-600 leading-relaxed font-bold italic bg-zinc-50 p-6 rounded-2xl">
            My daily life was a literal race against the clock. Ogilo Primary School was about 2km away. Lunch break was exactly 1 hour and 15 minutes. In that tiny window, we had to: 
            run home, lead cows to the river, bolt down lunch, and sprint back to be in our desks by 1:45 PM.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            If you were a minute late, you had to answer to Mr. Ombija (may he RIP), whose Geography lesson started 15 minutes before the official lunch break even ended. In the city, the reality for children is so different. Seeing them come into a more organized, intentional setup where they can run just for the sake of the wind in their faces and the dirt under their shoes? That is the real win.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Fuelling the Tribe</h3>
          <p className="text-zinc-600 leading-relaxed">
            Post-race, the "fuel" was strictly mandaaas and bananas. I think the Tribe is becoming addicted. Mike's ability to stash mandaas in an Uhuru bag deserves a scientific study. Bananas and mandaas are now officially part of the KinetiQ-Fit DNA.
          </p>
        </div>

        <div className="bg-zinc-950 text-white p-8 rounded-3xl border border-zinc-800 my-8">
          <h3 className="text-2xl font-black uppercase tracking-tight mb-4">See the Magic</h3>
          <p className="text-lg leading-relaxed mb-6">
            Words only go so far. To see the grit, the smiles, and the "cousins" in the trees, check out the full event gallery.
          </p>
          <Button variant="secondary" className="rounded-full font-black uppercase tracking-widest px-8" asChild>
             <a href="https://drive.google.com/drive/folders/1QT40LPcA4Hbk8Cg9BsV4lHEP8aJ8GrYP?usp=sharing" target="_blank" rel="noopener noreferrer">
                View Gallery <ExternalLink className="ml-2" size={16} />
             </a>
          </Button>
        </div>

        <div className="space-y-6 pt-8 border-t border-zinc-100">
          <p className="text-2xl font-black uppercase tracking-tight text-zinc-900">Are you ready to face 2026 head-on?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2" asChild>
              <a href="/events">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Events</span>
                <span className="text-sm font-bold">Upcoming Challenges</span>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2 border-primary/20 bg-primary/5 hover:bg-primary/10" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">The Tribe</span>
                <span className="text-sm font-bold">Join WhatsApp Group</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    ),
    category: "Journal",
    date: "April 25, 2026",
    author: "Capt. Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777472052013_Commitment_Run_Featured_Image_blog.jpeg",
  },
  {
    slug: HUNGER_SCAM_SLUG,
    title: "The Great Urban Hunger Scam: Why Are We Like This?",
    excerpt: "At what point did we decide that missing a snack is a national emergency? Exploring the reality of our 'Nairobi Routine' and the power of intermittent fasting.",
    metaDescription: "Exploring the reality of our 'Nairobi Routine' and the power of intermittent fasting with Kinetiq Fit.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            Last week, I watched a fully grown, tax-paying adult have a mid-life crisis because his masala chai was 20 minutes late. 
            He wasn't fainting or stranded; he was a "functioning professional" vibrating with the intensity of a toddler. 
            It made me wonder: at what point did we decide that missing a snack is a national emergency?
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The "Nairobi Routine" (A Tragedy in 4 Acts)</h3>
          <p className="text-zinc-600 leading-relaxed">
            Let's look at a typical day in the city:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Act 1: 07:00 AM</span>
              <p className="text-zinc-600 text-sm leading-relaxed">You wake up exhausted from a heavy dinner. You aren't hungry — you're just conscious. Yet, the ritual begins: strong tea with sugar, a large mandazi, and eggs.</p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Act 2: 10:00 AM</span>
              <p className="text-zinc-600 text-sm leading-relaxed">It's "Tea Break." Not because your stomach growled, but because the office provides snacks. You eat because it's there.</p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Act 3: 01:00 PM</span>
              <p className="text-zinc-600 text-sm leading-relaxed">Lunch. A heavy meal, followed by taking the lift instead of the stairs.</p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Act 4: 04:00 PM & 08:00 PM</span>
              <p className="text-zinc-600 text-sm leading-relaxed">You hear a biscuit wrapper crinkle. You weren't hungry, but suddenly you are spiritually involved. Then dinner, followed by the "Midnight Fridge Gaze."</p>
            </div>
          </div>
          <p className="text-zinc-900 font-black uppercase tracking-tight mt-6 text-center italic">At what point in that day were you actually hungry?</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Contrast and The Reality</h3>
          <p className="text-zinc-600 leading-relaxed">
            Contrast this with life upcountry, where people are active and busy, and life moves without constant refueling. 
            Somewhere along the way, we became adults who can sit through a three-hour board meeting without water but can't go two hours without "something small."
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Eating when you aren't hungry is like trying to fuel a car that's already full. We treat food as a coping mechanism for boredom, stress, or routine, rather than fuel.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Hunger Wave</h3>
          <p className="text-zinc-600 leading-relaxed">
            The first time I delayed my first meal, I thought I'd be starving. By 10 AM, I felt the drama, but I drank water and stayed busy. By 11:30 AM, the hunger vanished.
          </p>
          <div className="bg-zinc-950 text-white p-8 rounded-3xl border border-zinc-800 my-8">
            <p className="text-xl font-bold leading-relaxed italic">
              "Here's the secret: Hunger is a wave. It comes, it peaks, and if you don't feed it, it goes away. Your body needs to learn that you aren't going to 'rescue' it every time it gets bored."
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Bottom Line</h3>
          <p className="text-zinc-600 leading-relaxed">
            Intermittent fasting isn't a complex bio-hack; it's just choosing not to eat the second you open your eyes. 
            Tomorrow morning, don't rush. Push your first meal back an hour. Discipline doesn't start in the gym; 
            it starts in those quiet moments when your body asks for a biscuit and you say, "Not yet."
          </p>
          <p className="text-2xl font-black uppercase tracking-tighter text-zinc-900 pt-4">
            Because if you can't control your fork, what can you control?
          </p>
        </div>
      </div>
    ),
    category: "Wellness",
    date: "May 10, 2026",
    author: "Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777788726113_The_Great_Hunger_scam-_Blog.jpeg",
  },
  {
    slug: CHAIRS_SLUG,
    title: "Body Was Never Designed For Chairs",
    excerpt: "Let me start with a confession. Yesterday I sat down to answer one email. Forty minutes later I was still there... staring at the laptop like a museum exhibit titled: 'Modern Human in Their Natural Habitat.'",
    metaDescription: "Why the body was never designed for chairs and how to incorporate more movement into your life with Kinetiq Fit.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            Let me start with a confession. Yesterday I sat down to answer one email. Forty minutes later I was still there… staring at the laptop like a museum exhibit titled: "Modern Human in Their Natural Habitat."
          </p>
          <p className="text-zinc-600 leading-relaxed">
            If aliens landed on earth and observed our species for a few days, they would probably write something like this in their research notes: "Humans appear to be a sitting species that occasionally moves to find snacks." The problem? Your body was never designed for this lifestyle.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Body Is a Movement Machine</h3>
          <p className="text-zinc-600 leading-relaxed">
            For most of human history, movement wasn't optional — it was survival. Our ancestors didn't have gyms, smart watches, or fitness influencers telling them to hydrate. They had life. Daily life involved walking long distances, climbing hills, hunting and gathering, carrying water, and building shelters. Movement was simply how existence worked.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Fast forward to modern life. Now our daily routine looks something like this: Chair → Car → Chair → Couch → Bed. Then on Saturday morning we panic and try to fix everything with a one-hour heroic workout. Your body is quietly shaking its head.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Science Is Not Subtle</h3>
          <p className="text-zinc-600 leading-relaxed">
            Modern research is surprisingly blunt. A large meta-analysis published in the British Journal of Sports Medicine found that individuals who maintain consistent physical activity have roughly 20–30% lower risk of premature death compared to sedentary individuals. Movement literally extends your life.
          </p>
          <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
            <p className="text-zinc-900 font-bold leading-relaxed italic">
              Researchers studying sedentary behaviour have described prolonged sitting as "the new smoking." Not because sitting itself is evil, but because too much of it quietly disrupts the body's internal systems.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-bold text-sm uppercase">Metabolism slows</span>
            </li>
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-bold text-sm uppercase">Circulation decreases</span>
            </li>
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-bold text-sm uppercase">Insulin sensitivity drops</span>
            </li>
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-bold text-sm uppercase">Fat burning drops</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Chair: Humanity's Favourite Trap</h3>
          <p className="text-zinc-600 leading-relaxed">
            The chair is one of humanity's greatest inventions, and possibly a little too successful. We sit in cars, meetings, while eating, and while watching television. We even sit while discussing the importance of exercise.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Your Body Thinks You've Retired</h3>
          <p className="text-zinc-600 leading-relaxed">
            The body adapts quickly to whatever lifestyle you give it. If you move often, it becomes stronger. If you stay inactive, the body assumes you don't need those muscles anymore. Muscles weaken, metabolism slows, and posture deteriorates. Eventually, you stand up and make the universal adult sound: "Eish… my back." You have entered the early stages of Chair-Induced Aging.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Brain Loves Movement Too</h3>
          <p className="text-zinc-600 leading-relaxed">
            Movement isn't just about muscles; it's also about the brain. Exercise stimulates the release of BDNF (Brain-Derived Neurotrophic Factor) — a protein that helps protect and grow brain cells. Think of BDNF as fertiliser for your brain. That's why people who exercise regularly often experience improved focus, better mood, reduced stress, and sharper thinking.
          </p>
        </div>

        <div className="bg-zinc-950 text-white p-8 rounded-3xl border border-zinc-800 my-8">
          <p className="text-xl font-bold leading-relaxed italic">
              "The Good News: Movement Does Not Need Drama. Many people believe movement requires extreme workouts or intense gym sessions. But science says something much simpler: even moderate daily movement dramatically improves cardiovascular health, metabolic function, mental wellbeing, and longevity."
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Simple Fix Nobody Talks About</h3>
          <p className="text-zinc-600 leading-relaxed">
            The most powerful strategy is surprisingly boring: move more often. Research shows that breaking up long sitting periods with short movement breaks improves circulation and metabolic health. Stand every hour, take short walks, stretch, hold walking meetings, or climb stairs. In simple terms: interrupt the chair.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The KINETIQ-FIT Philosophy</h3>
          <p className="text-zinc-600 leading-relaxed">
            At KINETIQ-FIT we believe movement should feel normal, not dramatic. Movement should be daily maintenance for the human machine. Your body needs movement, recovery, and sleep. Ignore those long enough and the engine begins making strange noises — doctors call them symptoms.
          </p>
        </div>

        <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-200 text-center">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mb-4">A Small Challenge</h3>
          <p className="text-zinc-600 font-bold mb-6">
            Move every day. Your body doesn't care about the workout plan; it simply responds to movement signals. Before you sit down for another episode of Netflix tonight, ask yourself:
          </p>
          <p className="text-3xl font-black uppercase tracking-tighter text-zinc-900 italic">
            "Have I moved today?"
          </p>
        </div>
      </div>
    ),
    category: "Wellness",
    date: "May 15, 2026",
    author: "Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777789090802_The_Human_Body_Blog-.jpeg",
  },
  {
    slug: BYPASS_RECAP_SLUG,
    title: "East Decided to Show Off: An Eastern Bypass Run Recap",
    excerpt: "Reflecting on the first physical race organized by KinetiQ-Fit, from the stress of registration to the joy of a shared road.",
    metaDescription: "Recapping the Eastern Bypass Run with Kinetiq Fit - community, movement, and joy on the road.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            Let me confess, this event almost gave me hypertension, recovery, and testimony — all in one week. 
            This being the first ever physical race KinetiQ-Fit was organizing, we genuinely didn't know whether we were planning an event or preparing for heartbreak.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Registration humbled us; we marketed, we reminded, we nudged, we begged. Nothing. At one point, I even sat down and asked myself: "Captain… should we reduce from 2,500 to 1,500?" Because the numbers were moving like January salary after school fees. Then God showed up. By Thursday night we were at 95/100 registrations and we closed it there at 95% sale rate.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Race Day: The Eastern Bypass Delivered</h3>
          <p className="text-zinc-600 leading-relaxed">
            What happened that morning was bigger than a run. We didn't just gather; we formed a moving parliament of joy. 
            We shared the road with matatus, trucks, boda bodas, tuk tuks, cyclists, bikers, hand carts, donkeys, and cows. 
            But here is the beauty: we shared the road with discipline, patience, and smiles. No shouting, no drama — just calm strength.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Tribe Came from Everywhere</h3>
          <p className="text-zinc-600 leading-relaxed">
            This was not just Eastlands or Eastern Bypass. We had participants from Syokimau, Utawala, Ruai, Katani, Embakasi, Athi River, 
            Mlolongo, Donholm, Umoja, Buruburu, Komarock, Parklands, Langata, Roysambu, Rongai, Kitengela, Kasarani, Imara Daima, 
            Runda, Lavington, Karen, Riruta, Kabete, Kiambu, Kilimani, and virtual participants all the way from Mombasa. 
            This is when I realized that movement has no postcode.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Children Also Showed Up</h3>
          <p className="text-zinc-600 leading-relaxed">
            We had Gen X, Millennials, Gen Z, and Gen Alpha, all moving together. But the little ones were crashing kilometres 
            like the road was a bouncing castle. Running ahead, running back, running sideways.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Politburo Also Showed Up</h3>
          <p className="text-zinc-600 leading-relaxed">
            Old friends, spouses, and caucuses joined in. Couples running together — this is therapy, this is now becoming marriage counseling through movement.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">What the Tribe Said</h3>
          <p className="text-zinc-600 leading-relaxed">
            Participants shared their experiences, highlighting the community vibe, the challenging elevation, and the beautiful medals. 
            While some noted concerns regarding highway traffic and navigation at turning points, the overall sentiment was one of excitement 
            and a desire to join the next event.
          </p>
        </div>

        <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-200">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mb-6">We Also Learn</h3>
          <p className="mb-4 font-bold text-zinc-900 italic">You spoke — we listened:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-zinc-900" />
              <span className="font-bold text-sm uppercase">Hydration gaps</span>
            </li>
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-zinc-900" />
              <span className="font-bold text-sm uppercase">Traffic concerns</span>
            </li>
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-zinc-900" />
              <span className="font-bold text-sm uppercase">Marshal clarity</span>
            </li>
            <li className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
              <span className="w-2 h-2 rounded-full bg-zinc-900" />
              <span className="font-bold text-sm uppercase">Trail support</span>
            </li>
          </ul>
          <p className="mt-6 font-black text-center uppercase tracking-widest text-zinc-400">We improve. We grow. We move.</p>
        </div>

        <div className="bg-zinc-950 text-white p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">Next Stop: The Forest</h3>
            <p className="text-xl md:text-2xl font-bold italic mb-8 opacity-90">The Commitment Run</p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4">
                <MapPin className="text-zinc-400" />
                <span className="text-lg font-bold uppercase tracking-wider">Ngong Road Forest Sanctuary</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-zinc-400" />
                <span className="text-lg font-bold uppercase tracking-wider">25/4/2026, 7am</span>
              </div>
            </div>

            <p className="text-lg leading-relaxed mb-8 font-medium">
              A perfect holiday treat for the kids — please bring them along! 
              Bring the family. Bring The Tribe.
            </p>
            
            <Button size="lg" variant="secondary" className="rounded-full font-black uppercase tracking-widest px-8" asChild>
               <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                  Count Me In
               </a>
            </Button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    ),
    category: "Events",
    date: "April 29, 2026",
    author: "Capt. Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777789388881_Eastern_bypass.jpeg",
  },
  {
    slug: MILES_HOPE_SLUG,
    title: "The Ride of Hope, The Ride of Resilience - Miles & Hope 2025 Tour",
    excerpt: "I took the bold step with a leap of faith to enrol with the Extramilers... where we cycle to raise funds to educate orphans and vulnerable children.",
    metaDescription: "The 324km Miles & Hope 2025 Tour - cycling for a cause and building resilience with Kinetiq Fit.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            I took the bold step with a leap of faith to enrol with the Extramilers, a ministry within our church, International Christian Centre (ICC) Nairobi, through the Miles & Hope Initiative, where we cycle to raise funds to educate orphans and vulnerable children.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">How it all began</h3>
          <p className="text-zinc-600 leading-relaxed">
            Over the years, I have been wondering where best to plug in at church. Service is best when merged with passion. I registered with the Extramilers in 2019, bought a mountain bike, and joined a Saturday ride. It was a struggle, and I eventually quit that same day.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Fast forward to today, I am writing this because I finally completed the 3-day, 324km Miles & Hope tour. I bought a road bike, trained, and committed to the journey.
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-black uppercase tracking-tight text-zinc-900 mb-2">Day 1: ICC Nairobi–Ngong Town–Suswa–Mai Mahiu–Naivasha</h4>
            <p className="text-zinc-600 leading-relaxed">
              We aimed for 150km. The ride was smooth initially, but the stretch from Suswa to Mai Mahiu was brutal, with unforgiving winds and steep climbs. At 110km, I reached my limit and had to rely on the support bus for the final 40km.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-tight text-zinc-900 mb-2">Day 2: Naivasha–Engineer–Njambini–Limuru</h4>
            <p className="text-zinc-600 leading-relaxed">
              This day featured the best terrain but also some challenging climbs. I had a small collision with a fellow rider while trying to grab a banner, but we both came away without injuries. I finished 105km, bringing my total to 205km.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-tight text-zinc-900 mb-2">Day 3: Limuru–Ndenderu–Southern Pass–Ole Sereni–ICC</h4>
            <p className="text-zinc-600 leading-relaxed">
              The final 64km was a celebratory ride back to the church. It was a journey of completion, hope restored, and community.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Reflections from the Team</h3>
          <p className="text-zinc-600 leading-relaxed">
            The tour was a testament to resilience and purpose. Fellow riders shared their experiences:
          </p>
          <ul className="space-y-4">
            <li className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <p className="text-zinc-900 font-bold"><span className="text-primary">Wanderi G:</span> A veteran who battles the winds every year.</p>
            </li>
            <li className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <p className="text-zinc-900 font-bold"><span className="text-primary">Joseph Loso:</span> Emphasizes that every shilling raised changes a child's access to education.</p>
            </li>
            <li className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <p className="text-zinc-900 font-bold"><span className="text-primary">Chris Kay:</span> A 7-time warrior who finds dedication in helping others.</p>
            </li>
            <li className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <p className="text-zinc-900 font-bold"><span className="text-primary">Serah Njeri:</span> A first-timer who learned the value of persistence.</p>
            </li>
            <li className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <p className="text-zinc-900 font-bold"><span className="text-primary">Andrew Koros:</span> Found the tour to be a place of healing and spiritual breakthrough.</p>
            </li>
          </ul>
          <p className="text-zinc-900 font-bold italic leading-relaxed pt-4">
            Together, we echo one truth: Miles & Hope is not just a cycling tour — it is a classroom of resilience, a community of faith, and a lifeline for children whose futures depend on our courage to keep pedalling.
          </p>
        </div>

        <div className="bg-zinc-950 text-white p-8 rounded-3xl border border-zinc-800 my-8">
          <h3 className="text-2xl font-black uppercase tracking-tight mb-4">How to Support</h3>
          <p className="text-lg leading-relaxed mb-6">
            You can join the Miles & Hope/Extramilers for weekly rides or donate by buying miles at Kes 500/mile.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/10 rounded-xl">
              <p className="text-xs uppercase tracking-widest text-zinc-400 mb-1">Paybill</p>
              <p className="text-2xl font-black">889900 (Zinduka)</p>
            </div>
            <div className="p-4 bg-white/10 rounded-xl">
              <p className="text-xs uppercase tracking-widest text-zinc-400 mb-1">Account</p>
              <p className="text-2xl font-black">Miles & Hope</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Miles & Hope Objectives</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {[ 
               "Mobilize funds through cycling to educate orphaned and vulnerable children in Africa.",
               "Provide mentorship and inspiration to orphaned and vulnerable children and young leaders.",
               "Create a community of cycling enthusiasts growing in leadership competencies.",
               "Advocate for safe riding and environmental stewardship."
             ].map((obj, i) => (
               <div key={i} className="flex gap-3">
                 <div className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-bold text-zinc-900">
                   {i + 1}
                 </div>
                 <p className="text-sm text-zinc-600">{obj}</p>
               </div>
             ))}
          </div>
          <p className="text-zinc-600 leading-relaxed mt-6">
            We currently support 54 children, and we look forward to riding again in 2026.
          </p>
        </div>
      </div>
    ),
    category: "Events",
    date: "June 5, 2025",
    author: "Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777789695163_The_Ride_Of_Hope-Blog_Photo.jpeg",
  },
  {
    slug: RUNNING_TO_READ_SLUG,
    title: "Running to Read  Energy, Purpose, and the 5KM That Moved a Village",
    excerpt: "Movement is more than exercise; it is expression, gratitude, and community. Whether it's 5 km or 50 km, every step counts.",
    metaDescription: "Participating in the Running to Read event in Wamuyu Village - moving with purpose and supporting literacy.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            "Life Moves. So Do I."
          </p>
          <p className="text-zinc-600 leading-relaxed">
            What Does KINETIQ Really Mean?
          </p>
          <p className="text-zinc-600 leading-relaxed">
            KinetiQ is derived from Kinetic Energy — the energy of motion. In physics, it is defined as KE = ½mv². In simpler terms, the faster and stronger you move, the more alive your energy becomes. Movement gives life energy, and that is the core philosophy of KinetiQ.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">My 103-KM Drive to Walk 5-KM</h3>
          <p className="text-zinc-600 leading-relaxed">
            Last week, I hit my 50-kilometer weekly target, contributing to an annual total of over 2,300 km. However, the highlight was driving 103 km to Wamuyu Village, Machakos County, to participate in the "Running To Read" event organized by Kenya Connect. I wasn't just chasing steps; I was chasing purpose.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Kenya Connect — Building 'The Village That Reads'</h3>
          <p className="text-zinc-600 leading-relaxed">
            Kenya Connect envisions empowered communities that thrive through education. This year's 9th Annual Running To Read Festival brought together 160 students from 28 rural schools and 40 independent runners. The event celebrated literacy, with students recognized for their impressive reading achievements.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">2026 — The 10th Edition Is Coming!</h3>
          <p className="text-zinc-600 leading-relaxed">
            Mark your calendars for Saturday, October 10, 2026, for the 10th Annual Running to Read Festival. The event will feature 5K, 10K, 15K, and 21K races, alongside a book donation drive.
          </p>
          <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
            <p className="text-zinc-900 font-bold leading-relaxed italic">
              If you have books to donate, reach out via 0724 436 800 or <a href="mailto:tribe@kinetiq-fit.com" className="text-primary hover:underline">tribe@kinetiq-fit.com</a> to coordinate delivery. Learn more about their work at <a href="https://kenyaconnect.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">kenyaconnect.org</a>.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Final Thoughts</h3>
          <p className="text-zinc-600 leading-relaxed">
            Movement is more than exercise; it is expression, gratitude, and community. Whether it's 5 km or 50 km, every step counts. Keep running, reading, and giving.
          </p>
        </div>

        <div className="space-y-6 pt-8 border-t border-zinc-100">
          <p className="text-2xl font-black uppercase tracking-tight text-zinc-900">Ready to move with purpose?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2" asChild>
              <a href="/events">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Events</span>
                <span className="text-sm font-bold">Upcoming Challenges</span>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2 border-primary/20 bg-primary/5 hover:bg-primary/10" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">The Tribe</span>
                <span className="text-sm font-bold">Join WhatsApp Group</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    ),
    category: "Journal",
    date: "May 20, 2026",
    author: "Kapere Ndege",
    designation: "Executive Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777790094356_Wazungu-For_Blog.jpg",
  },
  {
    slug: FLYING_WHEELS_SLUG,
    title: "Flying Wheels & Grounded Grit  My 60KM Ride at The Grand Nairobi Bike Race",
    excerpt: "It was a very chilly morning in Nairobi, the sun was barely up when the hum of gears, the click of pedals, and the buzz of adrenaline filled the air.",
    metaDescription: "A 60KM ride at The Grand Nairobi Bike Race - exploring mindset, motion, and the KinetiQ 2026 Resolution.",
    content: (
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            It was a very chilly morning in Nairobi, the sun was barely up when the hum of gears, the click of pedals, and the buzz of adrenaline filled the air.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            The Grand Nairobi Bike Race had returned — and with it, riders from all walks of life all ready to test their mettle on the open road.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Ride: 4 Laps. 60 Kilometers. Pure Motion.</h3>
          <p className="text-zinc-600 leading-relaxed">I signed up for the 75 km category — five laps that promised equal parts fun and fatigue. At 43 years old, I was riding in the category of VETERANS. The first lap felt easy, but by the third, I was locked in that rhythm between pain and pride. It was a test of my mental strength to keep pushing my aluminium Carrerra Vanquish bike.</p>
          <p className="text-zinc-600 leading-relaxed">By the fourth lap, the "beasts" of the race — riders who seemed to fly — had already finished their race while I was still pushing through my third. I caught myself grinning, half in awe, half in disbelief. Every turn, every climb, and every gust of wind was a reminder of why I love this sport and why I love testing my fitness prowess.</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Reflection: Mind Over Machine</h3>
          <p className="text-zinc-600 leading-relaxed">
            Somewhere on that last lap, I stopped comparing and stopped counting kilometres. I just rode. It hit me that this wasn't about being the fastest or the flashiest; it was about being present. It was about pushing through discomfort, finding rhythm in chaos, and realizing that motion — in any form — is progress.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Bigger Picture: The KinetiQ 2026 Resolution</h3>
          <p className="text-zinc-600 leading-relaxed">
            This ride was part of a larger mission — the KinetiQ 2026 Resolution — a movement built around three pillars:
          </p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
              <p className="text-zinc-600 leading-relaxed"><strong>Running/Walking:</strong> Consistency and personal discipline.</p>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
              <p className="text-zinc-600 leading-relaxed"><strong>Cycling:</strong> Endurance and flow.</p>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
              <p className="text-zinc-600 leading-relaxed"><strong>Hiking:</strong> Nature and mindfulness.</p>
            </li>
          </ul>
          <p className="text-zinc-600 leading-relaxed">
            Together, they form a lifestyle that says we move because life moves. Whether it's 2 kilometres or 200, every step, spin, or climb counts.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Mindset: Keep Moving</h3>
          <p className="text-zinc-600 leading-relaxed">
            As I crossed that finish line, sweaty and satisfied, I realized you don't need the best bike; you just need your bike and the courage to ride it. That's the essence of KinetiQ — progress through motion. Because the moment you move, you grow. And growth is the ultimate finish line.
          </p>
        </div>

        <div className="space-y-6 pt-8 border-t border-zinc-100">
          <p className="text-2xl font-black uppercase tracking-tight text-zinc-900">Ready to join the revolution?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2" asChild>
              <a href="/events">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Events</span>
                <span className="text-sm font-bold">Upcoming Challenges</span>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2 border-primary/20 bg-primary/5 hover:bg-primary/10" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">The Tribe</span>
                <span className="text-sm font-bold">Join WhatsApp Group</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    ),
    category: "Journal",
    date: "October 27, 2025",
    author: "Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777790675354_Fliyng_Blog.jpeg",
  },
  {
    slug: STANCHART_SLUG,
    title: "The Stanchart Nairobi Marathon 2025",
    excerpt: "It's been 3 days since the streets of Nairobi turned into one long treadmill — and the Standard Chartered Marathon once again reminded us that Kenyans can run.",
    metaDescription: "Watching over 30,000 runners at the Stanchart Nairobi Marathon 2025 - a celebration of movement and community.",
    content: (      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium leading-relaxed italic text-zinc-700">
            It's been 3 days since the streets of Nairobi turned into one long treadmill — and the Standard Chartered Marathon once again reminded us that Kenyans can run for more than just maandamano.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            I stood there watching over 30,000 runners of every size, tribe, and passport. The sight was magical — a sea of bouncing heads, sweating bodies, and legs that looked like they had built-in turbo engines.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            From the full 42km elites to the 5km fun runners, everyone was in motion. Even the differently-abled runners — heroes in their own right — showed us what it means to move beyond limits.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Beasts of the Track</h3>
          <p className="text-zinc-600 leading-relaxed">
            Of course, the elites came to collect what's theirs. Benard Chepkwony and Hellen Chepkorir sprinted to glory in the men's and women's full marathons respectively — proving once again that to win, you've got to train like a beast.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            These 200 elite runners live by a creed: run like rent is due. The rest of us run for fitness, mental stability, and the occasional medals to show our future grandchildren and naysayers that we, too, were legends once.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">The Strugglers, The Survivors & The Side-Steppers</h3>
          <p className="text-zinc-600 leading-relaxed">
            Now let's be honest — most of the field looked like this was their first or second near-serious run or walk. Arms flapping, knees negotiating, GPS watches confused, sweat tricking from every possible pore. But hey — they showed up, determined to go to the finish line, collect their medals, and get selfies. That's more than most can say.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            And this is exactly where the message hits home: Walking and running shouldn't just be for hype or hashtags, but a way of life, a commitment to self-care, and a gateway to wellness.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">“Calories In vs Out” — The Vendor Chronicles</h3>
          <p className="text-zinc-600 leading-relaxed">
            After the finish line, the real marathon began — the one between ice cream stalls and beer tents. Heineken was a sponsor, but watching people replace their lost calories with triple scoops of vanilla was… well… poetic irony. Organizers, next year, can we have smoothie stands and chia seed or 'mayai pasua' booths, please?
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">My Two Cents</h3>
          <p className="text-zinc-600 leading-relaxed italic bg-zinc-50 p-6 rounded-2xl">
            I don't eat before a run — just two glasses of water an hour before flag-off. You don't need a buffet to conquer 21km; you need discipline, training, and a good playlist. Bottom line, know your body. Train your system and mind.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">What Now? Move Before the Merry Begins!</h3>
          <p className="text-zinc-600 leading-relaxed">
            If you watched the StanChart marathon from your couch thinking, “Next year I'll try,” this is your sign.
          </p>
          <p className="text-zinc-900 font-bold leading-relaxed">
            START NOW with our KinetiQ-Fit 21 Days of Christmas Challenge where you walk, jog, or run just 2.5 km daily from Dec 1st – 21st. This will only cost you a paltry KES 1,900, which includes a T-shirt at the start, a well-crafted medal at the finish, and a tribe of movers to inspire one another.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            And when the New Year hits, roll straight into the You Vs 2026 Resolution Challenge — 2,026 km of movement, one step at a time.
          </p>
        </div>

        <div className="bg-zinc-950 text-white p-8 rounded-3xl border border-zinc-800 my-8">
          <p className="text-xl font-bold leading-relaxed italic">
            "Because if the marathon taught us anything, it's this: You don't have to win a race — you just have to start one. Because life moves, so do you."
          </p>
        </div>

        <div className="space-y-6 pt-8 border-t border-zinc-100">
          <p className="text-2xl font-black uppercase tracking-tight text-zinc-900">Ready to start your journey?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2" asChild>
              <a href="/events">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Events</span>
                <span className="text-sm font-bold">Upcoming Challenges</span>
              </a>
            </Button>
            <Button variant="outline" className="h-auto py-6 rounded-2xl flex flex-col items-start gap-2 border-2 border-primary/20 bg-primary/5 hover:bg-primary/10" asChild>
              <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">The Tribe</span>
                <span className="text-sm font-bold">Join WhatsApp Group</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    ),
    category: "Journal",
    date: "October 30, 2025",
    author: "Capt. Kapere Ndege",
    designation: "Capt & Managing Director, KinetiQ-Fit",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777791569065_Stanchat_dammy.jpg",
  },
];

export function Blog() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedPost]);

  // Handle deep linking based on slug param
  useEffect(() => {
    if (slug) {
      const post = posts.find(p => p.slug === slug);
      if (post) {
        setSelectedPost(post);
      } else {
        setSelectedPost(null);
        navigate('/blog', { replace: true });
      }
    } else {
      setSelectedPost(null);
    }
  }, [slug, navigate]);

  const handlePostSelect = (post: Post | null) => {
    if (post) {
      navigate(`/blog/${post.slug}`);
    } else {
      navigate('/blog');
    }
  };

  const currentUrl = typeof window !== 'undefined' ? `https://kinetiq-fit.com${window.location.pathname}` : '';

  return (
    <div className="min-h-screen bg-white font-sans">
      <SEO 
        title={selectedPost ? selectedPost.title : "Journal | Movement Philosophy & Tribe Stories"}
        description={selectedPost ? selectedPost.excerpt : "Deep dives into the KINETIQ-FIT mindset. We explore the principles of Energy Management, the science of endurance, and tribe stories."}
        keywords="fitness blog, movement journal, Kapere Ndege, endurance stories, Nairobi fitness community"
        type={selectedPost ? 'article' : 'website'}
        url={currentUrl}
      />
      <AnimatePresence mode="wait">
        {!selectedPost ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section - Image background */}
            <section className="relative h-[40vh] sm:h-[60vh] md:h-[70vh] lg:h-[85vh] flex items-center justify-center overflow-hidden bg-zinc-950">
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777787691969_Jounal_best.jpeg"
                  alt="KinetiQ-Fit Movement Journal and tribe stories banner"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/50" />
              </div>
            </section>

            {/* Journal Categories Section */}
            <section className="py-16 md:py-24 bg-white border-b border-zinc-100">
              <div className="container px-4 mx-auto">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 mb-12 text-center">The Journal Categories</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                    <div className="space-y-4 text-center md:text-left">
                      <h3 className="text-xl font-black uppercase tracking-tight text-zinc-900">Movement Philosophy</h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        Deep dives into the KINETIQ-FIT mindset. We explore the principles of Energy Management, the science of endurance, and the psychology of discipline.
                      </p>
                    </div>
                    <div className="space-y-4 text-center md:text-left">
                      <h3 className="text-xl font-black uppercase tracking-tight text-zinc-900">Tribe Stories</h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        The heartbeat of the movement. Personal breakthroughs, community impact, and the voices of those who move with the Tribe — from the city loops to the mountain trails.
                      </p>
                    </div>
                    <div className="space-y-4 text-center md:text-left">
                      <h3 className="text-xl font-black uppercase tracking-tight text-zinc-900">Events & Dispatch</h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        Field notes from the road. Recaps of our Signature Rituals, upcoming challenges, and behind-the-scenes looks at our latest adventures and gear.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Post Grid */}
            <section className="py-20 md:py-32 bg-white">
              <div className="container px-4 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                  {posts.map((post, index) => (
                    <motion.article
                      key={post.slug}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="group cursor-pointer flex flex-col"
                      onClick={() => handlePostSelect(post)}
                    >
                      {/* Grid Image - Strictly Only for Specific Posts */}
                      {shouldShowPhotos(post.slug) && post.image && (
                        <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-zinc-100">
                          <img
                            src={post.image}
                            alt={post.title}
                            className={`w-full h-full transition-transform duration-700 group-hover:scale-110 ${(post.slug === FLYING_WHEELS_SLUG || post.slug === STANCHART_SLUG) ? 'object-contain' : 'object-cover'}`}
                          />
                          <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
                        </div>
                      )}

                      <div className="flex flex-col flex-grow">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-3">
                          {post.category}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-[1.1] mb-4 group-hover:text-zinc-700 transition-colors">
                          {post.title}
                        </h2>
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-zinc-100">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                            <Calendar size={12} className="text-zinc-400" /> {post.date}
                          </span>
                          <span className="text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                            Read More <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="post"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white"
          >
            {/* Post Hero */}
            <header className="bg-zinc-950 pt-40 pb-20 md:pt-56 md:pb-32 relative">
              <div className="container px-4 mx-auto max-w-4xl">
                <Button 
                  variant="ghost" 
                  onClick={() => handlePostSelect(null)}
                  className="mb-12 text-zinc-500 hover:text-white hover:bg-transparent p-0 font-bold uppercase tracking-widest text-[10px]"
                >
                  <ArrowLeft className="mr-2" size={14} /> Back to Journal
                </Button>
                
                <div className="space-y-6">
                  <span className="inline-block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
                    {selectedPost.category}
                  </span>
                  <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-white">
                    {selectedPost.title}
                  </h1>
                  <div className="flex items-center gap-6 pt-8">
                     {/* Avatar block strictly only for Specific Posts */}
                     {shouldShowPhotos(selectedPost.slug) && (
                       <Avatar className="w-12 h-12 border border-zinc-700 bg-zinc-800">
                          <AvatarImage src={AUTHOR_IMAGE_URL} alt={selectedPost.author} className="object-cover" />
                          <AvatarFallback className="bg-zinc-800 text-white font-black">
                             {selectedPost.author.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                       </Avatar>
                     )}
                     <div className="text-left">
                        <p className="font-black uppercase text-xs text-white mb-1">{selectedPost.author}</p>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">{selectedPost.date}</p>
                     </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Post Main Content */}
            <main className="py-20 md:py-32">
              <div className="container px-4 mx-auto max-w-4xl">
                {/* Featured Image - Strictly Only for Specific Posts */}
                {shouldShowPhotos(selectedPost.slug) && selectedPost.image && (
                  <div className={`relative aspect-[16/9] mb-16 md:mb-24 overflow-hidden shadow-2xl ${(selectedPost.slug === FLYING_WHEELS_SLUG || selectedPost.slug === STANCHART_SLUG) ? 'bg-zinc-950' : 'bg-zinc-100'}`}>
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className={`w-full h-full ${(selectedPost.slug === FLYING_WHEELS_SLUG || selectedPost.slug === STANCHART_SLUG) ? 'object-contain' : 'object-cover'}`}
                    />
                  </div>
                )}

                {/* Content */}
                <article className="prose prose-zinc prose-lg max-w-none mb-24 prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tight prose-p:text-zinc-600 prose-p:leading-relaxed">
                  {selectedPost.content}
                </article>

                {/* Author & Share */}
                <div className="border-t border-zinc-100 pt-16 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-6">
                     {/* Avatar block strictly only for Specific Posts */}
                     {shouldShowPhotos(selectedPost.slug) && (
                       <Avatar className="w-16 h-16 bg-zinc-950">
                          <AvatarImage src={AUTHOR_IMAGE_URL} alt={selectedPost.author} className="object-cover" />
                          <AvatarFallback className="bg-zinc-950 text-white text-xl font-black">
                             {selectedPost.author.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                       </Avatar>
                     )}
                     <div>
                        <p className="font-black uppercase text-base leading-none mb-1">{selectedPost.author}</p>
                        <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">{selectedPost.designation}</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                    <ShareMenu title={selectedPost.title} url={currentUrl} />
                  </div>
                </div>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared CTA Section */}
      <section className="py-24 md:py-40 bg-zinc-950 text-white text-center">
        <div className="container px-4 mx-auto max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8"
          >
            Become Part of <br className="hidden md:block" /> The Tribe
          </motion.h2>
          <p className="text-base md:text-lg text-zinc-400 mb-12 leading-relaxed font-bold uppercase tracking-widest max-w-2xl mx-auto">
            Experience the movement firsthand. Join our community for updates, events, and motivation.
          </p>
          <Button size="lg" className="rounded-none px-12 py-8 text-lg font-black uppercase bg-white text-zinc-950 hover:bg-zinc-200 transition-colors" asChild>
             <a href="https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY" target="_blank" rel="noopener noreferrer">
                Join Our WhatsApp
             </a>
          </Button>
        </div>
      </section>
    </div>
  );
}