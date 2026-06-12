import { Product } from '../types/inventory';

const STORAGE_KEY = 'kinetiq_inventory';

const initialProducts: Product[] = [
  {
    id: 1,
    name: "2-Piece Hoodie & Pants Suit Set",
    price: "KSh 5,200",
    image: "https://kinetiq-fit.sites.repaint.com/kinetiq-hoodie-pants-set-88c2.jpg",
    category: "men",
    description: "High-performance gear for loops, runs and gym",
    badge: "Best Seller",
    sku: "KQ-M-HP-001",
    colors: ["Black", "Grey", "Navy"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "2-Piece Thumbnail Joggers",
    price: "KSh 5,200",
    image: "https://kinetiq-fit.sites.repaint.com/kinetiq-thumbnail-joggers-49a1.jpg",
    category: "men",    description: "High-performance gear for loops, runs and gym",
    badge: "Essential",
    sku: "KQ-M-TJ-002",
    colors: ["Black", "Dark Grey"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 3,
    name: "Casual 2-Piece Collar Zipper Pant Suit",
    price: "KSh 4,000",
    image: "https://kinetiq-fit.sites.repaint.com/casual-2-piece-solid-color-colla-6f33.jpg",
    category: "men",
    description: "High-performance gear for loops, runs and gym",
    sku: "KQ-M-CZ-003",
    colors: ["Blue", "Black"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 4,
    name: "Casual Pullover Hoodie Sweat Pants Set",
    price: "KSh 4,000",
    image: "https://kinetiq-fit.sites.repaint.com/casual-pullover-hoodie-sweat-pan-5b3d.jpg",
    category: "men",
    description: "Hoodies and loose-fit sets for post-training",
    badge: "Popular",
    sku: "KQ-M-PH-004",
    colors: ["Olive", "Black", "Beige"],
    sizes: ["M", "L", "XL", "XXL"]
  },
  {
    id: 5,
    name: "Collarless Sweater & Wide-Leg Pants",
    price: "KSh 3,500",
    image: "https://kinetiq-fit.sites.repaint.com/collarless-sweater-and-wide-leg-735c.jpg",
    category: "women",
    description: "Athleisure for daily wear",
    sku: "KQ-W-CW-005",
    colors: ["Cream", "Brown"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 6,
    name: "Denim Short",
    price: "KSh 2,000",
    image: "https://kinetiq-fit.sites.repaint.com/kinetiq-denim-short-985c.jpg",
    category: "women",
    description: "Athleisure for daily wear",
    sku: "KQ-W-DS-006",
    colors: ["Light Blue", "Dark Blue"],
    sizes: ["26", "28", "30", "32"]
  },
  {
    id: 7,
    name: "Double Zipper Casual Sportswear",
    price: "KSh 4,200",
    image: "https://kinetiq-fit.sites.repaint.com/double-zipper-casual-sportswear-1a18.jpg",
    category: "women",
    description: "High-performance gear for loops, runs and gym",
    sku: "KQ-W-DZ-007",
    colors: ["Pink", "Black"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 10,
    name: "Hooded Sweater & Wide-Leg Pants Set",
    price: "KSh 4,000",
    image: "https://kinetiq-fit.sites.repaint.com/hooded-sweater-and-wide-leg-pant-1e3c.jpg",
    category: "women",
    description: "Hoodies and loose-fit sets for post-training",
    badge: "Heavy Duty",
    sku: "KQ-W-HS-010",
    colors: ["Grey", "Black"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 8,
    name: "Fitness Sweat Sauna Shaper",
    price: "KSh 2,000",
    image: "https://kinetiq-fit.sites.repaint.com/fitness-sweat-sauna-shaper-251a.jpg",
    category: "women",
    description: "High-performance gear for loops, runs and gym",
    badge: "Limited",
    sku: "KQ-W-SS-008",
    colors: ["Black"],
    sizes: ["One Size"]
  },
  {
    id: 9,
    name: "Flared Fitness Cargo Pants",
    price: "KSh 3,500",
    image: "https://kinetiq-fit.sites.repaint.com/flared-fitness-cargo-pants-d8ad.jpg",
    category: "women",
    description: "Athleisure for daily wear",
    sku: "KQ-W-FC-009",
    colors: ["Khaki", "Black"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 11,
    name: "High Neck Pullover Two-Piece Set",
    price: "KSh 4,200",
    image: "https://kinetiq-fit.sites.repaint.com/high-neck-pullover-two-piece-set-e26c.jpg",
    category: "women",
    description: "Athleisure for daily wear",
    sku: "KQ-W-HN-011",
    colors: ["Navy", "Emerald"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 12,
    name: "KinetiQ Active Wear Set",
    price: "KSh 4,500",
    image: "https://kinetiq-fit.sites.repaint.com/kinetiq-active-wear-set-507f.jpg",
    category: "men",
    description: "High-performance gear for loops, runs and gym",
    sku: "KQ-M-AW-012",
    colors: ["Charcoal", "Black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 16,
    name: "Official 2026 KinetiQ-Fit Signature",
    price: "KSh 1,500",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777623069627_2.jpeg",
    images: [
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777623069627_2.jpeg",
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777623051910_WhatsApp_Image_2026-04-30_at_12.56.12_PM.jpeg"
    ],
    category: "unisex",
    description: "Unisex fit, lightweight, breathable fabric suitable for training and lifestyle wear.",
    badge: "New Arrival",
    sku: "KQ-U-SIG-016",
    colors: ["Grey with black graphic"],
    sizes: ["S", "M", "L", "XL", "2XL"]
  },
  {
    id: 17,
    name: "KINETIQ-FIT FlowSet Luxe (Women)",
    price: "KSh 3,250",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777873682248_FlowSet_Luxe.jpeg",
    category: "women",
    description: "A refined, minimalist athleisure set designed for movement, recovery, and everyday performance. 2-piece set: Relaxed-fit crewneck sweatshirt + sculpted leggings. Soft-touch, breathable, midweight stretch fabric.",
    badge: "New Arrival",
    sku: "KQ-W-FL-017",
    colors: ["Desert Sand", "Black"],
    sizes: ["XL"]
  },
  {
    id: 18,
    name: "KINETIQ-FIT Pace Cap",
    price: "KSh 1,500",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777873927146_Kinetiq_Fit_Cap.jpeg",
    category: "unisex",
    description: "Blends athletic functionality with street-ready style. Lightweight structured front and breathable mesh panels keep airflow constant whether training or stepping out casually. Features moisture-wicking band and adjustable strap.",
    badge: "New Arrival",
    sku: "KQ-U-KPC-018",
    colors: ["Black", "Off-white", "Nude", "Army green"],
    sizes: ["All fitting"]
  },
  {
    id: 19,
    name: "KINETIQ MotionCore Utility Belt",
    price: "KSh 1,200",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777874460783_Motion_Belt.jpeg",
    category: "unisex",
    description: "A sleek, unisex waist bag engineered to stay secure and lightweight whether you're running, cycling, training, or on the move. It features a low-profile, ergonomic fit that sits snug against the body, minimizing bounce and distraction. The main compartment is equipped with a water-resistant zipper to keep your essentials safe and dry. Reflective detailing enhances visibility in low-light conditions.",
    badge: "New Arrival",
    sku: "KQ-U-MCU-019",
    colors: ["Black", "Grey"],
    sizes: ["All fitting"]
  },
  {
    id: 20,
    name: "KINETIQ-FIT ThermoCore Sweat Tee",
    price: "KSh 1,000",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777875133499_Thermo_Core.jpeg",
    category: "unisex",
    description: "The ultimate fat burner. Dual-layer construction with inner heat-trap lining accelerates sweat production. Lightweight, stretch-fit for unrestricted movement and athletic compression fit for a sculpted look. Ideal for gym training, running, and HIIT.",
    badge: "New Arrival",
    sku: "KQ-U-TCS-020",
    colors: ["Black"],
    sizes: ["S/M", "L/XL"]
  },
  {
    id: 23,
    name: "KINETIQ AeroFlex Motion Set",
    price: "KES 2,900",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778235649925_Aeroflex_Main.jpeg",
    category: "women",
    description: "Movement and styled for presence. Performance-driven two-piece designed for active women. The cropped zip-up jacket features a structured, body-contouring fit. Breathable stretch fabric. High-rise compression shorts.",
    badge: "New Arrival",
    sku: "KQ-W-AMS-023",
    colors: ["Black", "Army Green", "Gray", "Light Green"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 24,
    name: "KINETIQ-FIT Urban Flex Tracksuit",
    price: "KES 4,850",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777959208531_2.jpeg",
    category: "men",
    description: "Two-piece set (hooded jacket + jogger pants). Soft, breathable fabric. Full-zip jacket with adjustable hood. Tapered joggers with comfortable fit. Side pockets for convenience.",
    badge: "New Arrival",
    sku: "KQ-M-UF-024",
    colors: ["Black/Grey"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 25,
    name: "KINETIQ-FIT Pulse Tracksuit",
    price: "KES 4,850",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777959634585_WhatsApp_Image_2026-04-30_at_2.33.23_PM.jpeg",
    category: "men",
    description: "Two-piece set (hoodie + jogger pants), Soft, cotton breathable fabric for all-day comfort, Hoodie with adjustable drawstrings and front pocket, Signature red stripe detailing for a bold finish.",
    badge: "New Arrival",
    sku: "KQ-M-PT-025",
    colors: ["Black & White with Red Stripes"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 26,
    name: "KINETIQ CoreSkin Compression Long Sleeve",
    price: "KES 1,250",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777959990553_Core_Skin.jpeg",
    category: "men",
    description: "A sleek, second-skin performance layer built for movement, intensity, and clean aesthetics.",
    badge: "New Arrival",
    sku: "KQ-M-CSL-026",
    colors: ["Black", "White"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 27,
    name: "KINETIQ-FIT Terrain Quilt Crew",
    price: "KES 1,650",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777960602557_Teraain_Quilt_Crew.jpeg",
    category: "men",
    description: "Premium quilt-textured fabric for a refined look. Soft, breathable, and midweight comfort. Clean crew neck design. Athletic-relaxed fit (structured but easy on the body). Ribbed cuffs and hem for shape retention. Ideal for lifestyle wear, travel, and casual outdoor settings.",
    badge: "New Arrival",
    sku: "KQ-M-TQC-027",
    colors: ["White", "Charcoal Grey", "Khaki"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 28,
    name: "KINETIQ-FIT Apex Knit Polo",
    price: "KES 1,550",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777981808676_Apex.jpeg",
    category: "men",
    description: "Premium textured knit fabric. Breathable, soft, and lightweight feel. Athletic tailored fit (enhanced upper body silhouette). Classic polo collar with clean placket. Durable stretch for comfort and movement. Minimalist KINETIQ-FIT chest branding. Ideal for lifestyle wear, light training, and smart-casual fits.",
    badge: "New Arrival",
    sku: "KQ-M-AKP-028",
    colors: ["Sand Brown", "Charcoal Grey", "White"],
    sizes: ["L", "XL"]
  },
  {
    id: 29,
    name: "KINETIQ-FIT Desert Ease Set",
    price: "KES 4,550",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777982560840_Desert_Set.jpeg",
    images: ["https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777982560840_Desert_Set.jpeg"],
    category: "men",
    description: "Soft presence. Quiet confidence. Two-piece set (hooded button-up top + relaxed pants). Soft textured fabric with breathable airflow. Lightweight and gentle on the skin. Button-down front with a casual hood design. Single chest pocket for minimal utility styling. Elastic waistband with adjustable drawstring. Relaxed fit for all-day comfort and movement.",
    badge: "New Arrival",
    sku: "KQ-M-DES-029",
    colors: ["Sand Beige", "Grey"],
    sizes: ["M", "L", "XL", "2XL"]
  },
  {
    id: 30,
    name: "KINETIQ-FIT Urban Command Set",
    price: "KES 4,550",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777982774445_Urban_Command_set.jpeg",
    category: "men",
    description: "Two-piece set (structured over shirt + tapered jogger pants). Premium soft-touch fabric with breathable comfort. Button-down front with reinforced snap buttons. Dual chest utility pockets for a clean, functional look. Elastic waistband with adjustable drawstring. Relaxed yet tailored fit for a sharp silhouette.",
    badge: "New Arrival",
    sku: "KQ-M-UCS-030",
    colors: ["Steel Blue"],
    sizes: ["L", "XL", "2XL"]
  },
  {
    id: 31,
    name: "KINETIQ-FIT CORE UTILITY SHORTS (2-IN-1)",
    price: "KES 2,000",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777984683833_Utility_Short.jpeg",
    category: "men",
    description: "2-in-1 compression + outer shell design, Breathable, sweat-wicking fabric, Functional utility pockets (including zip pocket), Athletic tapered fit, Durable for both training and casual wear",
    badge: "New Arrival",
    sku: "KQ-M-CUS-031",
    colors: ["Black", "Grey", "Cream"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 32,
    name: "KINETIQ-FIT Regal Knit Set",
    price: "KES 4,950",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777984863094_Regal_Knit.jpeg",
    category: "men",
    description: "Refined comfort. Elevated presence. Two-piece set (V-neck long-sleeve top + tapered pants). Premium textured knit fabric for a refined finish. Soft, breathable, and comfortable on the skin. Elastic waistband with adjustable drawstring. Tailored relaxed fit for a clean silhouette. Ideal for lifestyle wear, travel, and elevated downtime.",
    badge: "New Arrival",
    sku: "KQ-M-RKS-032",
    colors: ["Sand Gold"],
    sizes: ["L", "XL"]
  },
  {
    id: 33,
    name: "KINETIQ-FIT CoreFlow Lounge Set",
    price: "KES 4,250",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777985307093_Core_Flow.jpeg",
    category: "men",
    description: "Designed for everyday discipline (recovery days, travel, off-duty comfort). Two-piece set (long-sleeve top + relaxed pants). Soft-touch, breathable fabric (ideal for warm & cool conditions). Lightweight feel with natural stretch. Elastic waistband with adjustable drawstring. Relaxed, straight-leg fit for comfort and mobility. Perfect for recovery, travel, lounging, and light workouts.",
    badge: "New Arrival",
    sku: "KQ-M-CFL-033",
    colors: ["Army Green", "Light Grey", "Dark Grey"],
    sizes: ["M", "L", "XL", "XXL"]
  },
  {
    id: 34,
    name: "KINETIQ-FIT Luxe Knit Set",
    price: "KES 4,950",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777985514119_Luxe_Knit_set.jpeg",
    category: "men",
    description: "Two-piece set (button-up top + jogger pants), Soft, textured knit fabric, Structured collar with front button closure, Chest pocket detail for a refined finish, Tapered joggers with elastic waistband and drawstring, Side pockets for convenience.",
    badge: "New Arrival",
    sku: "KQ-M-LKS-034",
    colors: ["Cream / Off-White"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 35,
    name: "KINETIQ-FIT Core Compression Set",
    price: "KES 3,250",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777985739053_Compression.jpeg",
    category: "men",
    description: "Built close to the body. Ready for performance. 3-piece set (compression top + compression leggings + training shorts), Breathable, sweat-wicking fabric, Compression fit for support and performance, Lightweight outer shorts for mobility and comfort",
    badge: "New Arrival",
    sku: "KQ-M-CCS-035",
    colors: ["Grey", "Black"],
    sizes: ["S", "M", "L", "XL", "2XL"]
  },
  {
    id: 36,
    name: "KINETIQ-FIT Utility Denim Shorts",
    price: "KES 1,500",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777986120812_Utility_Denim.jpeg",
    category: "men",
    description: "Rugged style. Everyday comfort. Details: Durable denim fabric, Relaxed fit for all-day comfort, Cargo-style side pocket with flap, Classic waistband with belt loops, Distressed detailing for a rugged finish",
    badge: "New Arrival",
    sku: "KQ-M-UDS-036",
    colors: ["Washed Blue Denim"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 37,
    name: "KINETIQ-FIT Core Active Set",
    price: "KES 2,500",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777986365426_Active_set.jpeg",
    category: "men",
    description: "Clean comfort. Everyday movement. 2-piece set (t-shirt + shorts), Lightweight, breathable fabric. Features side stripe detailing or cargo pocket options. Elastic waistband with drawstring. Relaxed athletic fit.",
    badge: "New Arrival",
    sku: "KQ-M-CAS-037",
    colors: ["Navy", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 38,
    name: "KINETIQ-FIT Velocity Run Set",
    price: "KES 1,950",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777986878623_Velocity.jpeg",
    category: "men",
    description: "Built for motion. Ready for pace. 2-piece set (performance tee + 2-layer shorts). Quick-drying, breathable fabric. Inner layer for support, outer layer for mobility. Lightweight and comfortable for running and training.",
    badge: "New Arrival",
    sku: "KQ-M-VRS-038",
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 39,
    name: "KINETIQ-FIT Apex 5-in-1 Training Set",
    price: "KES 4,850",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778494861531_Apex_5.jpeg",
    images: [
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778495126028_Apex_2.jpeg",
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778494861531_Apex_5.jpeg"
    ],
    category: "unisex",
    description: `All-in. No compromises.

What’s Included:
Compression Top
Compression Legging
Training Short
Performance T-Shirt
Lightweight Hooded Jacket

Details:
Breathable, sweat-friendly fabric
Compression support for performance and recovery
Layered flexibility for different weather and training intensity
Athletic fit across all pieces`,
    badge: "New Arrival",
    sku: "KQ-U-APX-039",
    colors: ["Black Set", "Grey (Print) Set"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 40,
    name: "KINETIQ-FIT Flex Hooded Training Vest",
    price: "KES 1,250",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777987542553_Hooded_Training.jpeg",
    category: "men",
    description: "Built for movement. Designed for intensity. Lightweight, breathable fabric. Sleeveless design for full range of motion. Functional hood with drawstrings. Athletic fit for gym and active wear.",
    badge: "New Arrival",
    sku: "KQ-M-FHT-040",
    colors: ["White", "Khaki", "Grey"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 41,
    name: "KINETIQ-FIT Stride Training Tracksuit — Grey",
    price: "KES 4,800",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777988004278_Stride_Training.jpeg",
    category: "men",
    description: "Two-piece set (jacket + pants), Lightweight, breathable fabric, Full-zip jacket with high neck, Tapered pants with comfortable fit, Athletic design with contrast side detailing, Suitable for training and lifestyle wear",
    badge: "New Arrival",
    sku: "KQ-M-STT-041",
    colors: ["Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 42,
    name: "KINETIQ-FIT Essential Daily Vest",
    price: "KES 1,500",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1777988112121_Essential_Daily_Vest.jpeg",
    category: "men",
    description: "Designed for relaxed, all-day wear. Made from soft, breathable cotton, it delivers a comfortable fit that works whether you're at home, out and about, or layering it into your casual look or official wear. 100% cotton, soft, breathable. Comfortable everyday fit.",
    badge: "New Arrival",
    sku: "KQ-M-EDV-042",
    colors: ["Black", "Grey", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 43,
    name: "KINETIQ SculptFlex Elevate Set",
    price: "KES 3,250",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778237124298_Sculptex_2_cut.jpeg",
    images: [
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778237124298_Sculptex_2_cut.jpeg",
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778237124296_Sculp_Flex_1_CUT.jpeg"
    ],
    category: "women",
    description: `Fusion of performance and feminine form

Details:
2 piece (jacket + legging) made of spandex
Crafted from breathable, stretch-engineered fabric
Designed for versatility—whether you're on a run, in a session, or stepping out in elevated athleisure.
Subtle panel detailing enhances shape and structure.`,
    badge: "New Arrival",
    sku: "KQ-W-SFE-043",
    colors: ["Starshine Black", "Gray Lake Blue", "Milk Skin Purple", "Ivory White", "Cardamom Green"],
    sizes: ["S", "M", "L", "XL", "2XL"]
  },
  {
    id: 44,
    name: "KINETIQ-FIT // CORE SET — TEEN EDITION",
    price: "KES 2,550",
    image: "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778237761456_KINETIQ_SculptFlex_Elevate_Set_fnale_1.jpeg",
    images: [
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778237761456_KINETIQ_SculptFlex_Elevate_Set_fnale_1.jpeg",
      "https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1778237761454_KINETIQ_SculptFlex_Elevate_Set_Finale.jpeg"
    ],
    category: "unisex",
    description: `Built for movement. Designed for identity.

Details:
Designed for teens in motion
Works for training, school downtime, travel, or events
Balanced between comfort + structure`,
    badge: "New Arrival",
    sku: "KQ-U-CST-044",
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];

const EXCLUDED_PRODUCTS: string[] = [
  'KinetiQ Kids Activewear Set',
  'KinetiQ Junior Hoodie',
  'KinetiQ Kids Joggers'
];

export const inventoryService = {
  getProducts: (): Product[] => {
    let products = [...initialProducts];
    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Merge stored products with initial products to ensure new hardcoded ones show up
        // while preserving changes made to existing ones.
        parsed.forEach((storedProduct: Product) => {
          const index = products.findIndex(p => p.id === storedProduct.id);
          if (index !== -1) {
            products[index] = storedProduct;
          } else {
            products.push(storedProduct);
          }
        });
      } catch (e) {
        console.error('Failed to parse inventory', e);
      }
    }
    
    // Filter out removed products
    return products.filter(p => !EXCLUDED_PRODUCTS.includes(p.name));
  },

  saveProducts: (products: Product[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  },

  updateProduct: (productId: number, updates: Partial<Product>) => {
    const products = inventoryService.getProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      inventoryService.saveProducts(products);
      return products[index];
    }
    return null;
  },

  addProduct: (product: Omit<Product, 'id'>) => {
    const products = inventoryService.getProducts();
    const newId = Math.max(0, ...products.map(p => p.id)) + 1;
    const newProduct = { ...product, id: newId };
    products.push(newProduct);
    inventoryService.saveProducts(products);
    return newProduct;
  }
};