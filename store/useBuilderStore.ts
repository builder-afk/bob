import { create } from "zustand";

export interface BuilderProject {
  id: string;
  name: string;
  type: string;
  location: string;
  thumbnail: string;
  videoUrl?: string;
  views: number;
  floors: number;
  rooms: number;
  status: "completed" | "in-progress";
}

export interface BuilderReview {
  id: string;
  userName: string;
  rating: number;
  review: string;
  projectType: string;
  date: string;
}

export interface BuilderService {
  id: string;
  name: string;
  description: string;
}

export type ProfessionalCategory =
  | "Builder"
  | "Architect"
  | "Interior Designer"
  | "Landscape Architect"
  | "Structural Engineer"
  | "Supplier";

export interface HouseImage {
  src: string;
  label: string;
  /** A photo fills the frame. Drawing sheets are shown whole. */
  photo?: boolean;
}

export interface Builder {
  id: string;
  name: string;
  company: string;
  category: ProfessionalCategory;
  /** Photo for the home page and the directory. Use a different one for each professional. */
  coverImage: string;
  tagline: string;
  bio: string;
  location: string;
  specializations: string[];
  rating: number;
  reviewCount: number;
  experience: string;
  verified: boolean;
  featured: boolean;
  completedProjects: number;
  startingPrice: string;
  avgPricePerSqft: string;
  services: BuilderService[];
  reviews: BuilderReview[];
  projects: BuilderProject[];
  /** One house, from its drawings to the finished building. */
  house?: HouseImage[];
}

const houses = {
  house1: [
    { src: "/house1/transform-1.webp", label: "Front elevation" },
    { src: "/house1/transform-5.webp", label: "Brick and stone options" },
    { src: "/house1/transform-6.webp", label: "Finished in brick", photo: true },
    { src: "/house1/transform-7.webp", label: "Finished in stone", photo: true },
  ],
  house2: [
    { src: "/house2/transform-3.webp", label: "Plans, sections and details" },
    { src: "/house2/transform-2.webp", label: "Brick version, every side" },
    { src: "/house2/transform-1.webp", label: "Stone version, every side" },
  ],
  house3: [
    { src: "/house3/transform-1.webp", label: "Elevations" },
    { src: "/house3/transform-2.webp", label: "Brick and stone options" },
    { src: "/house3/transform-5.webp", label: "Full drawing sheet" },
    { src: "/house3/transform-3.webp", label: "Finished in brick", photo: true },
    { src: "/house3/transform-4.webp", label: "Finished in stone", photo: true },
  ],
  house4: [
    { src: "/house4/transform-1.webp", label: "Elevations" },
    { src: "/house4/transform-2.webp", label: "Brick and stone options" },
    { src: "/house4/transform-7.webp", label: "Full drawing sheet" },
    { src: "/house4/transform-3.webp", label: "Finished in brick", photo: true },
    { src: "/house4/transform-4.webp", label: "Finished in stone", photo: true },
    { src: "/house4/transform-6.webp", label: "Stone version, every side" },
  ],
  house5: [
    { src: "/house5/transform-1.webp", label: "Front elevation" },
    { src: "/house5/transform-4.webp", label: "Full drawing sheet" },
    { src: "/house5/transform-2.webp", label: "Finished house", photo: true },
    { src: "/house5/transform-3.webp", label: "Every side" },
  ],
  house6: [
    { src: "/house6/transform-1.webp", label: "Front elevation" },
    { src: "/house6/transform-2.webp", label: "All four elevations" },
    { src: "/house6/transform-6.webp", label: "Full drawing sheet" },
    { src: "/house6/transform-3.webp", label: "Finished house", photo: true },
    { src: "/house6/transform-4.webp", label: "Every side" },
  ],
} satisfies Record<string, HouseImage[]>;

const builders: Builder[] = [
  {
    id: "builder-1",
    name: "Arjun Kapoor",
    company: "Kapoor & Associates",
    category: "Builder",
    coverImage: "/house1/transform-7.webp",
    tagline: "Crafting luxury residences that redefine modern living",
    bio: "Award-winning architect with 15+ years of experience in luxury residential design. Specializing in villas and contemporary homes that blend seamlessly with their natural surroundings. Featured in Architectural Digest India and recognized with the IIID Award for Excellence.",
    location: "Mumbai, India",
    specializations: ["Luxury Villas", "Contemporary Homes", "Sustainable Design", "Interior Architecture"],
    rating: 4.9,
    reviewCount: 127,
    experience: "15+ years",
    verified: true,
    featured: true,
    completedProjects: 48,
    startingPrice: "₹45L",
    avgPricePerSqft: "₹3,200",
    services: [
      { id: "s1", name: "Turnkey Construction", description: "End-to-end construction from foundation to finishing with premium materials" },
      { id: "s2", name: "Interior Design", description: "Luxury interior design with curated furniture and decor selection" },
      { id: "s3", name: "Renovation", description: "Transform existing spaces with modern design sensibilities" },
      { id: "s4", name: "Architecture", description: "Custom architectural design with 3D visualization and walkthroughs" },
    ],
    reviews: [
      { id: "r1", userName: "Priya Sharma", rating: 5, review: "Arjun transformed our vision into reality. The attention to detail in our villa is extraordinary. Every corner tells a story.", projectType: "Villa", date: "2 weeks ago" },
      { id: "r2", userName: "Rohit Mehta", rating: 5, review: "Professional, creative, and always on time. Our penthouse looks like it belongs in a magazine. Highly recommend!", projectType: "Apartment", date: "1 month ago" },
      { id: "r3", userName: "Anita Desai", rating: 4, review: "Great design sensibility. The forest retreat exceeded our expectations. Minor delays but the result was worth the wait.", projectType: "Villa", date: "2 months ago" },
      { id: "r4", userName: "Vikash Kumar", rating: 5, review: "The Glass House is a masterpiece. Arjun understood exactly what we wanted: minimalism with warmth.", projectType: "House", date: "3 months ago" },
    ],
    projects: [
      { id: "bp-101", name: "Azure Infinity Pool Villa", type: "Villa", location: "Goa", thumbnail: "/posters/infinity-pool-showcase.webp", videoUrl: "/poll/infinity-pool-showcase.mp4", views: 16500, floors: 3, rooms: 12, status: "completed" },
      { id: "bp-1", name: "Ocean Crest Villa", type: "Villa", location: "Goa", thumbnail: "/posters/boho-decor.webp", videoUrl: "/projects/boho-decor.mp4", views: 12800, floors: 3, rooms: 14, status: "completed" },
      { id: "bp-2", name: "Skyline Penthouse", type: "Apartment", location: "Mumbai", thumbnail: "/posters/family-dinner.webp", videoUrl: "/projects/family-dinner.mp4", views: 6200, floors: 2, rooms: 8, status: "completed" },
      { id: "bp-3", name: "Forest Retreat", type: "Villa", location: "Lonavala", thumbnail: "/posters/quiet-garden.webp", videoUrl: "/projects/quiet-garden.mp4", views: 5100, floors: 2, rooms: 10, status: "completed" },
      { id: "bp-4", name: "The Glass House", type: "House", location: "Pune", thumbnail: "/posters/air-fryer-dinner.webp", videoUrl: "/projects/air-fryer-dinner.mp4", views: 4800, floors: 1, rooms: 6, status: "completed" },
      { id: "bp-5", name: "Coral Bay Residence", type: "Villa", location: "Alibaug", thumbnail: "", views: 2900, floors: 2, rooms: 11, status: "in-progress" },
      { id: "bp-6", name: "Urban Loft", type: "Apartment", location: "Mumbai", thumbnail: "", views: 4200, floors: 1, rooms: 5, status: "completed" },
    ],
    house: houses.house1,
  },
  {
    id: "builder-2",
    name: "Meera Patel",
    company: "Studio Meera",
    category: "Architect",
    coverImage: "/house2/rear-2.webp",
    tagline: "Sustainable architecture rooted in Indian heritage",
    bio: "Passionate about creating eco-conscious living spaces that honor traditional Indian architectural principles while embracing modern technology. Pioneer in bamboo construction and passive cooling systems. TEDx speaker on 'The Future of Sustainable Housing in India'.",
    location: "Ahmedabad, India",
    specializations: ["Sustainable Architecture", "Heritage Restoration", "Eco-Homes", "Bamboo Construction"],
    rating: 4.8,
    reviewCount: 93,
    experience: "12+ years",
    verified: true,
    featured: true,
    completedProjects: 35,
    startingPrice: "₹28L",
    avgPricePerSqft: "₹2,100",
    services: [
      { id: "s5", name: "Turnkey Construction", description: "Eco-friendly construction using sustainable materials and methods" },
      { id: "s6", name: "Interior Design", description: "Heritage-inspired interiors with modern sustainable materials" },
      { id: "s7", name: "Renovation", description: "Green renovation with energy-efficient upgrades" },
      { id: "s8", name: "Architecture", description: "Biophilic and passive design architecture" },
    ],
    reviews: [
      { id: "r5", userName: "Deepak Joshi", rating: 5, review: "Meera's bamboo construction is genius. Our home stays cool naturally even in Ahmedabad summers. Truly innovative.", projectType: "House", date: "1 week ago" },
      { id: "r6", userName: "Kavita Reddy", rating: 5, review: "The Heritage Courtyard Home is a dream. She perfectly blended traditional Rajasthani elements with modern living.", projectType: "House", date: "3 weeks ago" },
      { id: "r7", userName: "Suresh Nair", rating: 4, review: "Great sustainable approach. The solar integration works seamlessly. Would love to work with her again.", projectType: "House", date: "2 months ago" },
    ],
    projects: [
      { id: "bp-104", name: "Serenity Wellness Estate", type: "Villa", location: "Lonavala", thumbnail: "/posters/wellness-estate-stretch.webp", videoUrl: "/poll/wellness-estate-stretch.mp4", views: 14800, floors: 2, rooms: 14, status: "completed" },
      { id: "bp-7", name: "Bamboo Haven", type: "House", location: "Ahmedabad", thumbnail: "/posters/suburban-ranch.webp", videoUrl: "/videos/suburban-ranch.mp4", views: 5600, floors: 2, rooms: 8, status: "completed" },
      { id: "bp-8", name: "Heritage Courtyard Home", type: "House", location: "Jaipur", thumbnail: "", views: 4200, floors: 2, rooms: 12, status: "completed" },
      { id: "bp-9", name: "Earth House", type: "Villa", location: "Udaipur", thumbnail: "", views: 3800, floors: 1, rooms: 7, status: "completed" },
      { id: "bp-10", name: "Solar Residence", type: "House", location: "Vadodara", thumbnail: "", views: 2100, floors: 2, rooms: 9, status: "completed" },
    ],
    house: houses.house2,
  },
  {
    id: "builder-3",
    name: "Vikram Singh",
    company: "VS Architects",
    category: "Architect",
    coverImage: "/house3/transform-4.webp",
    tagline: "Transforming commercial spaces into iconic landmarks",
    bio: "Leading commercial architect known for designing some of India's most iconic office complexes and retail spaces. With a team of 40+ architects, VS Architects has delivered projects across 8 cities. Winner of the A+D Architecture Award 2024.",
    location: "Delhi NCR, India",
    specializations: ["Commercial Architecture", "Office Design", "Retail Spaces", "Urban Planning"],
    rating: 4.7,
    reviewCount: 156,
    experience: "20+ years",
    verified: true,
    featured: true,
    completedProjects: 72,
    startingPrice: "₹1.2Cr",
    avgPricePerSqft: "₹4,500",
    services: [
      { id: "s9", name: "Turnkey Construction", description: "Large-scale commercial construction with project management" },
      { id: "s10", name: "Interior Design", description: "Corporate and retail interior design at scale" },
      { id: "s11", name: "Renovation", description: "Office space modernization and commercial upgrades" },
      { id: "s12", name: "Architecture", description: "Iconic commercial architecture and urban planning" },
    ],
    reviews: [
      { id: "r8", userName: "Amit Gupta", rating: 5, review: "TechPark Alpha is the crown jewel of our portfolio. Vikram's team delivered a world-class facility on time and on budget.", projectType: "Commercial", date: "1 month ago" },
      { id: "r9", userName: "Neha Kapoor", rating: 4, review: "The Innovation Hub is stunning. Great attention to employee wellbeing in the design. A few minor revisions needed but overall excellent.", projectType: "Office", date: "2 months ago" },
      { id: "r10", userName: "Rajesh Agarwal", rating: 5, review: "Nexus Mall has become a landmark. Vikram understood the retail experience perfectly. Footfall exceeded projections by 40%.", projectType: "Commercial", date: "3 months ago" },
    ],
    projects: [
      { id: "bp-105", name: "The Grand Pavilion Atrium", type: "Commercial", location: "Delhi NCR", thumbnail: "/posters/grand-pavilion-decor.webp", videoUrl: "/poll/grand-pavilion-decor.mp4", views: 13900, floors: 3, rooms: 28, status: "completed" },
      { id: "bp-11", name: "TechPark Alpha", type: "Commercial", location: "Gurugram", thumbnail: "/posters/online-store.webp", videoUrl: "/projects/online-store.mp4", views: 12400, floors: 8, rooms: 45, status: "completed" },
      { id: "bp-12", name: "Nexus Mall", type: "Commercial", location: "Noida", thumbnail: "/posters/wedding-aisle.webp", videoUrl: "/projects/wedding-aisle.mp4", views: 9800, floors: 4, rooms: 60, status: "completed" },
      { id: "bp-13", name: "Innovation Hub", type: "Office", location: "Delhi", thumbnail: "/posters/family-car.webp", videoUrl: "/projects/family-car.mp4", views: 7600, floors: 6, rooms: 32, status: "completed" },
      { id: "bp-14", name: "Skyway Tower", type: "Commercial", location: "Chandigarh", thumbnail: "/posters/hair-ideas.webp", videoUrl: "/projects/hair-ideas.mp4", views: 5200, floors: 12, rooms: 80, status: "in-progress" },
      { id: "bp-15", name: "Co-Work Central", type: "Office", location: "Gurugram", thumbnail: "", views: 3400, floors: 3, rooms: 20, status: "completed" },
    ],
    house: houses.house3,
  },
  {
    id: "builder-4",
    name: "Priya Deshmukh",
    company: "PD Interiors & Architecture",
    category: "Interior Designer",
    coverImage: "/trick/living-room-1-midcentury.webp",
    tagline: "Where interior artistry meets architectural precision",
    bio: "Interior-focused architect who believes every room tells a story. Known for creating luxurious yet livable spaces with meticulous attention to detail. Has worked with top real estate developers including Lodha, Godrej, and Oberoi.",
    location: "Pune, India",
    specializations: ["Interior Architecture", "Luxury Apartments", "Penthouse Design", "Space Planning"],
    rating: 4.9,
    reviewCount: 84,
    experience: "10+ years",
    verified: true,
    featured: false,
    completedProjects: 41,
    startingPrice: "₹18L",
    avgPricePerSqft: "₹2,800",
    services: [
      { id: "s13", name: "Turnkey Construction", description: "Complete apartment and penthouse fit-outs from scratch" },
      { id: "s14", name: "Interior Design", description: "Bespoke luxury interiors with custom furniture design" },
      { id: "s15", name: "Renovation", description: "Apartment makeovers and space optimization" },
      { id: "s16", name: "Architecture", description: "Residential architectural design with interior integration" },
    ],
    reviews: [
      { id: "r11", userName: "Meghna Shah", rating: 5, review: "Priya's eye for detail is unmatched. Our 3BHK feels like a boutique hotel. She thought of things we never even considered.", projectType: "Apartment", date: "2 weeks ago" },
      { id: "r12", userName: "Arjun Bhatia", rating: 5, review: "The Royal Penthouse is beyond our wildest dreams. Every material and light fixture was executed to perfection.", projectType: "Apartment", date: "1 month ago" },
    ],
    projects: [
      { id: "bp-103", name: "Sunset Deck & Terrace Penthouse", type: "Apartment", location: "Mumbai", thumbnail: "/posters/luxury-patio-lifestyle.webp", videoUrl: "/poll/luxury-patio-lifestyle.mp4", views: 15200, floors: 2, rooms: 8, status: "completed" },
      { id: "bp-17", name: "Royal Penthouse", type: "Apartment", location: "Mumbai", thumbnail: "/posters/interior-walkthrough.webp", videoUrl: "/videos/interior-walkthrough.mp4", views: 5900, floors: 2, rooms: 9, status: "completed" },
      { id: "bp-16", name: "Luxe Living 3BHK", type: "Apartment", location: "Pune", thumbnail: "/posters/modern-design-showcase.webp", videoUrl: "/videos/modern-design-showcase.mp4", views: 4800, floors: 1, rooms: 6, status: "completed" },
      { id: "bp-18", name: "Minimalist Studio", type: "Apartment", location: "Bangalore", thumbnail: "", views: 2400, floors: 1, rooms: 3, status: "completed" },
    ],
  },
  {
    id: "builder-5",
    name: "Rahul Menon",
    company: "Menon Builders",
    category: "Builder",
    coverImage: "/house5/transform-2.webp",
    tagline: "Building dream homes across South India",
    bio: "Third-generation builder with deep roots in Kerala's construction industry. Specializes in tropical architecture that maximizes ventilation and natural light. Known for on-time delivery and transparent pricing.",
    location: "Kochi, India",
    specializations: ["Tropical Architecture", "Residential Construction", "Farm Houses", "Resort Design"],
    rating: 4.6,
    reviewCount: 198,
    experience: "18+ years",
    verified: true,
    featured: true,
    completedProjects: 95,
    startingPrice: "₹22L",
    avgPricePerSqft: "₹1,800",
    services: [
      { id: "s17", name: "Turnkey Construction", description: "Complete residential construction with Kerala craftsmanship" },
      { id: "s18", name: "Interior Design", description: "Tropical and traditional Kerala interior design" },
      { id: "s19", name: "Renovation", description: "Heritage home restoration and modernization" },
      { id: "s20", name: "Architecture", description: "Climate-responsive tropical architecture design" },
    ],
    reviews: [
      { id: "r13", userName: "Thomas George", rating: 5, review: "The Kerala Lake House is paradise. Rahul's understanding of tropical living is unmatched. The natural ventilation is incredible.", projectType: "House", date: "1 week ago" },
      { id: "r14", userName: "Lakshmi Nair", rating: 4, review: "Great value for money. The Spice Plantation Villa was delivered on time. Minor finishing issues resolved quickly.", projectType: "Villa", date: "1 month ago" },
      { id: "r15", userName: "Samuel Mathew", rating: 5, review: "Riverside Resort is a masterpiece. The blend of Kerala architecture with modern amenities is perfect. Guests love it.", projectType: "Commercial", date: "2 months ago" },
    ],
    projects: [
      { id: "bp-22", name: "Riverside Resort", type: "Commercial", location: "Wayanad", thumbnail: "/posters/rustic-wedding.webp", videoUrl: "/projects/rustic-wedding.mp4", views: 11200, floors: 3, rooms: 24, status: "completed" },
      { id: "bp-19", name: "Kerala Lake House", type: "House", location: "Alleppey", thumbnail: "/posters/pnw-craftsman.webp", videoUrl: "/videos/pnw-craftsman.mp4", views: 9200, floors: 2, rooms: 8, status: "completed" },
      { id: "bp-23", name: "Heritage Nalukettu", type: "House", location: "Thrissur", thumbnail: "/posters/luxury-villa-tour.webp", videoUrl: "/videos/luxury-villa-tour.mp4", views: 8400, floors: 1, rooms: 15, status: "completed" },
      { id: "bp-20", name: "Spice Plantation Villa", type: "Villa", location: "Munnar", thumbnail: "/posters/modern-farmhouse.webp", videoUrl: "/videos/modern-farmhouse.mp4", views: 7800, floors: 2, rooms: 12, status: "completed" },
      { id: "bp-21", name: "Coastal Breeze Homes", type: "House", location: "Kochi", thumbnail: "", views: 5400, floors: 2, rooms: 10, status: "completed" },
    ],
    house: houses.house5,
  },
  {
    id: "builder-6",
    name: "Nisha Agarwal",
    company: "NexGen Architects",
    category: "Architect",
    coverImage: "/house6/transform-3.webp",
    tagline: "Futuristic designs for the next generation of living",
    bio: "Young, dynamic architect pushing the boundaries of parametric design and computational architecture. Her firm combines AI-assisted design with human creativity to deliver spaces that feel ahead of their time.",
    location: "Bangalore, India",
    specializations: ["Parametric Design", "Smart Homes", "Futuristic Architecture", "Mixed-Use Developments"],
    rating: 4.8,
    reviewCount: 62,
    experience: "7+ years",
    verified: true,
    featured: false,
    completedProjects: 24,
    startingPrice: "₹35L",
    avgPricePerSqft: "₹3,600",
    services: [
      { id: "s21", name: "Turnkey Construction", description: "Smart home construction with IoT and automation integration" },
      { id: "s22", name: "Interior Design", description: "Futuristic interior design with smart material selection" },
      { id: "s23", name: "Renovation", description: "Smart home conversion and technology retrofitting" },
      { id: "s24", name: "Architecture", description: "Parametric and computational architectural design" },
    ],
    reviews: [
      { id: "r16", userName: "Kiran Rao", rating: 5, review: "The Curve House is unlike anything I've seen. Nisha's parametric design creates spaces that feel alive. Truly next-gen.", projectType: "House", date: "2 weeks ago" },
      { id: "r17", userName: "Anand Sharma", rating: 5, review: "Smart Living Pod is the future. Everything is automated, the design is minimal yet functional. Nisha is a visionary.", projectType: "Apartment", date: "1 month ago" },
    ],
    projects: [
      { id: "bp-26", name: "Parametric Office", type: "Office", location: "Bangalore", thumbnail: "/posters/architectural-highlight.webp", videoUrl: "/videos/architectural-highlight.mp4", views: 5800, floors: 4, rooms: 18, status: "completed" },
      { id: "bp-24", name: "The Curve House", type: "House", location: "Bangalore", thumbnail: "", views: 4600, floors: 2, rooms: 7, status: "completed" },
      { id: "bp-25", name: "Smart Living Pod", type: "Apartment", location: "Hyderabad", thumbnail: "", views: 3200, floors: 1, rooms: 4, status: "completed" },
    ],
    house: houses.house6,
  },
  // ── New: Interior Designer ──
  {
    id: "builder-7",
    name: "Aanya Sharma",
    company: "Aanya Studio",
    category: "Interior Designer",
    coverImage: "/house1/transform-4.webp",
    tagline: "Curating spaces that inspire everyday living",
    bio: "Award-winning interior designer with a signature style blending Scandinavian minimalism with warm Indian textures. Known for transforming compact urban apartments into luxurious, functional spaces. Featured in Elle Decor India and Beautiful Homes.",
    location: "Bangalore, India",
    specializations: ["Modern Minimalism", "Compact Spaces", "Luxury Apartments", "Home Staging"],
    rating: 4.9,
    reviewCount: 76,
    experience: "9+ years",
    verified: true,
    featured: true,
    completedProjects: 38,
    startingPrice: "₹12L",
    avgPricePerSqft: "₹1,600",
    services: [
      { id: "s25", name: "Full Home Interiors", description: "End-to-end interior design from concept to execution" },
      { id: "s26", name: "Kitchen & Bath Design", description: "Modular kitchen and luxury bathroom design" },
      { id: "s27", name: "Home Staging", description: "Professional staging for property sales and rentals" },
      { id: "s28", name: "Furniture Curation", description: "Custom furniture design and sourcing from artisan workshops" },
    ],
    reviews: [
      { id: "r18", userName: "Ritika Jain", rating: 5, review: "Aanya transformed our 2BHK into something out of a magazine. Her sense of color and proportion is extraordinary.", projectType: "Apartment", date: "1 week ago" },
      { id: "r19", userName: "Siddharth Roy", rating: 5, review: "The Japandi Living Room is a masterpiece. Minimal yet warm. Aanya understood our lifestyle perfectly.", projectType: "Apartment", date: "3 weeks ago" },
    ],
    projects: [
      { id: "bp-30", name: "Bohemian Farmhouse", type: "House", location: "Goa", thumbnail: "", views: 6800, floors: 1, rooms: 6, status: "completed" },
      { id: "bp-27", name: "Japandi Living Room", type: "Apartment", location: "Bangalore", thumbnail: "", views: 5200, floors: 1, rooms: 4, status: "completed" },
      { id: "bp-28", name: "Terracotta Penthouse", type: "Apartment", location: "Mumbai", thumbnail: "", views: 4100, floors: 2, rooms: 7, status: "completed" },
      { id: "bp-29", name: "Cloud White Studio", type: "Apartment", location: "Pune", thumbnail: "", views: 3400, floors: 1, rooms: 3, status: "completed" },
    ],
  },
  // ── New: Landscape Architect ──
  {
    id: "builder-8",
    name: "Kabir Thakur",
    company: "GreenScape Design",
    category: "Landscape Architect",
    coverImage: "/trick/terrace-empty.webp",
    tagline: "Designing living landscapes that breathe with nature",
    bio: "Landscape architect specializing in creating immersive outdoor environments for residential estates, resort campuses, and commercial complexes. Pioneer in rooftop gardens and vertical green walls in Indian urban settings. Member of the Indian Society of Landscape Architects.",
    location: "Pune, India",
    specializations: ["Garden Design", "Rooftop Gardens", "Vertical Green Walls", "Resort Landscaping"],
    rating: 4.7,
    reviewCount: 54,
    experience: "11+ years",
    verified: true,
    featured: false,
    completedProjects: 29,
    startingPrice: "₹8L",
    avgPricePerSqft: "₹900",
    services: [
      { id: "s29", name: "Garden Design", description: "Custom garden layouts with native and exotic plants" },
      { id: "s30", name: "Rooftop Gardens", description: "Urban rooftop oases with irrigation and drainage systems" },
      { id: "s31", name: "Vertical Green Walls", description: "Living green walls for interiors and building facades" },
      { id: "s32", name: "Hardscape Design", description: "Pathways, water features, outdoor seating, and pergolas" },
    ],
    reviews: [
      { id: "r20", userName: "Devika Patil", rating: 5, review: "Kabir created an oasis on our terrace. The rooftop garden is now our favourite spot in the house. Plants are thriving!", projectType: "House", date: "2 weeks ago" },
      { id: "r21", userName: "Manish Kulkarni", rating: 4, review: "The resort landscaping at our Lonavala property is stunning. Guests constantly compliment the gardens. Great work.", projectType: "Commercial", date: "1 month ago" },
    ],
    projects: [
      { id: "bp-33", name: "Hillside Resort Landscape", type: "Commercial", location: "Lonavala", thumbnail: "", views: 5200, floors: 1, rooms: 1, status: "completed" },
      { id: "bp-32", name: "Sky Garden Terrace", type: "Apartment", location: "Mumbai", thumbnail: "", views: 4500, floors: 1, rooms: 1, status: "completed" },
      { id: "bp-31", name: "Zen Courtyard Garden", type: "House", location: "Pune", thumbnail: "", views: 3800, floors: 1, rooms: 1, status: "completed" },
      { id: "bp-34", name: "Villa Green Wall", type: "Villa", location: "Bangalore", thumbnail: "", views: 2900, floors: 1, rooms: 1, status: "completed" },
    ],
  },
  {
    id: "builder-9",
    name: "Rajiv Menon",
    company: "RM Developments",
    category: "Builder",
    coverImage: "/house3/transform-3.webp",
    tagline: "Building affordable luxury homes",
    bio: "Focused on delivering high-quality homes with premium finishes at accessible price points.",
    location: "Chennai, India",
    specializations: ["Apartments", "Gated Communities", "Affordable Luxury"],
    rating: 4.5,
    reviewCount: 112,
    experience: "12+ years",
    verified: true,
    featured: false,
    completedProjects: 40,
    startingPrice: "₹40L",
    avgPricePerSqft: "₹4,000",
    services: [
      { id: "s33", name: "Turnkey Construction", description: "Complete residential construction" },
    ],
    reviews: [],
    projects: [],
    house: houses.house3,
  },
  {
    id: "builder-10",
    name: "Sneha Reddy",
    company: "SR Architecture",
    category: "Architect",
    coverImage: "/house4/transform-3.webp",
    tagline: "Modern designs for modern living",
    bio: "Passionate about minimalist architecture and maximizing natural light.",
    location: "Hyderabad, India",
    specializations: ["Villas", "Minimalist Design", "Modern Architecture"],
    rating: 4.8,
    reviewCount: 67,
    experience: "8+ years",
    verified: true,
    featured: false,
    completedProjects: 20,
    startingPrice: "₹30L",
    avgPricePerSqft: "₹3,500",
    services: [
      { id: "s34", name: "Architecture", description: "Residential architectural design" },
    ],
    reviews: [],
    projects: [],
    house: houses.house4,
  },
  {
    id: "builder-11",
    name: "Karan Singh",
    company: "KS Landscapes",
    category: "Landscape Architect",
    coverImage: "/trick/garden-empty.webp",
    tagline: "Bringing nature to your doorstep",
    bio: "Creating beautiful, sustainable gardens and outdoor living spaces.",
    location: "Delhi NCR, India",
    specializations: ["Garden Design", "Outdoor Living", "Sustainable Landscaping"],
    rating: 4.6,
    reviewCount: 45,
    experience: "10+ years",
    verified: true,
    featured: false,
    completedProjects: 28,
    startingPrice: "₹5L",
    avgPricePerSqft: "₹500",
    services: [
      { id: "s35", name: "Garden Design", description: "Custom garden layouts" },
    ],
    reviews: [],
    projects: [],
  },
  {
    id: "builder-12",
    name: "Pooja Desai",
    company: "PD Studios",
    category: "Interior Designer",
    coverImage: "/trick/bedroom-8-luxury.webp",
    tagline: "Elegant interiors for every budget",
    bio: "Specializing in cozy, elegant interiors that reflect your personal style.",
    location: "Mumbai, India",
    specializations: ["Apartment Interiors", "Cozy Spaces", "Budget-friendly Design"],
    rating: 4.7,
    reviewCount: 89,
    experience: "7+ years",
    verified: true,
    featured: false,
    completedProjects: 45,
    startingPrice: "₹8L",
    avgPricePerSqft: "₹1,200",
    services: [
      { id: "s36", name: "Interior Design", description: "Full apartment interiors" },
    ],
    reviews: [],
    projects: [],
  },
  {
    id: "builder-13",
    name: "Anil Kumar",
    company: "AK Builders",
    category: "Builder",
    coverImage: "/trick/home-office-modern.webp",
    tagline: "Reliable construction, delivered on time",
    bio: "Known for our commitment to quality and strict adherence to timelines.",
    location: "Bangalore, India",
    specializations: ["Commercial Construction", "Office Spaces", "Retail Layouts"],
    rating: 4.4,
    reviewCount: 150,
    experience: "20+ years",
    verified: true,
    featured: false,
    completedProjects: 55,
    startingPrice: "₹60L",
    avgPricePerSqft: "₹3,000",
    services: [
      { id: "s37", name: "Commercial Construction", description: "Large scale commercial projects" },
    ],
    reviews: [],
    projects: [],
    house: houses.house1,
  },
  {
    id: "builder-14",
    name: "Riya Sharma",
    company: "RS Design Co.",
    category: "Interior Designer",
    coverImage: "/house2/rear-1.webp",
    tagline: "Bold designs for creative spaces",
    bio: "Creating vibrant, inspiring spaces for creative professionals and startups.",
    location: "Pune, India",
    specializations: ["Startup Offices", "Creative Studios", "Vibrant Interiors"],
    rating: 4.9,
    reviewCount: 105,
    experience: "9+ years",
    verified: true,
    featured: true,
    completedProjects: 38,
    startingPrice: "₹15L",
    avgPricePerSqft: "₹2,000",
    services: [
      { id: "s38", name: "Office Interiors", description: "Creative workspace design" },
    ],
    reviews: [],
    projects: [],
  },
  {
    id: "builder-15",
    name: "Dr. Alok Verma",
    company: "Apex Structural Engineering",
    category: "Structural Engineer",
    coverImage: "/house1/transform-6.webp",
    tagline: "Precision structural analysis, seismic resilience & cantilever innovation",
    bio: "IIT-Bombay PhD with 18+ years of engineering leadership. Apex has engineered 120+ high-rises, seismic-isolated foundations, and architectural cantilever structures across Mumbai, Delhi, and Bangalore.",
    location: "Mumbai, India",
    specializations: ["Seismic Design", "Post-Tensioned Slabs", "Cantilever Frameworks", "Structural Audits"],
    rating: 4.9,
    reviewCount: 78,
    experience: "18+ years",
    verified: true,
    featured: true,
    completedProjects: 114,
    startingPrice: "₹10L",
    avgPricePerSqft: "₹450",
    services: [
      { id: "s39", name: "Structural Design", description: "Seismic-resistant RCC & high-tensile steel engineering" },
      { id: "s40", name: "Structural Audit", description: "Non-destructive testing and safety certification" },
      { id: "s41", name: "Cantilever Engineering", description: "Bespoke architectural cantilever calculation & modeling" },
    ],
    reviews: [
      { id: "r22", userName: "Vivek Singhania", rating: 5, review: "Apex engineered our 30-foot cliffside cantilever pool villa with zero vibration. Outstanding technical mastery.", projectType: "Villa", date: "2 weeks ago" },
    ],
    projects: [
      { id: "bp-150", name: "Ocean Cantilever Core", type: "Villa", location: "Goa", thumbnail: "/posters/infinity-pool-showcase.webp", videoUrl: "/poll/infinity-pool-showcase.mp4", views: 14200, floors: 3, rooms: 8, status: "completed" },
    ],
    house: houses.house1,
  },
  {
    id: "builder-16",
    name: "CeraLux Architectural Materials",
    company: "CeraLux Global",
    category: "Supplier",
    coverImage: "/house4/transform-4.webp",
    tagline: "Next-gen Italian porcelain, low-E glazing & biophilic surface systems",
    bio: "Leading specification manufacturer supplying large-format porcelain slabs, acoustic acoustic wood louvers, and smart kinetic glass facades to premier architectural studios across India.",
    location: "Ahmedabad, India",
    specializations: ["Italian Porcelain", "Low-E Glazing", "Acoustic Wood Louvers", "Thermal Insulation"],
    rating: 4.8,
    reviewCount: 142,
    experience: "14+ years",
    verified: true,
    featured: true,
    completedProjects: 195,
    startingPrice: "₹15L",
    avgPricePerSqft: "₹650",
    services: [
      { id: "s42", name: "Material Specification", description: "Direct architect catalog & 3D sample swatch delivery" },
      { id: "s43", name: "Custom Dry-Lay Consultation", description: "Full room scale dry-lay previews and edge beveling" },
      { id: "s44", name: "Facade Supply & Fitting", description: "Engineered weather-sealed cladding systems" },
    ],
    reviews: [
      { id: "r23", userName: "Ar. Sunita Roy", rating: 5, review: "CeraLux provided flawless bookmatched Statuario slabs for our penthouse project in Mumbai. The 3D swatches were 100% accurate.", projectType: "Apartment", date: "1 month ago" },
    ],
    projects: [
      { id: "bp-160", name: "Haute-Couture Marble Penthouse", type: "Apartment", location: "Mumbai", thumbnail: "/posters/interior-walkthrough.webp", videoUrl: "/videos/interior-walkthrough.mp4", views: 18900, floors: 2, rooms: 10, status: "completed" },
    ],
  },
  {
    id: "builder-17",
    name: "Aditi Sengupta",
    company: "Nova Matrix Consultants",
    category: "Structural Engineer",
    coverImage: "/house6/transform-1.webp",
    tagline: "Eco-optimized structural matrices & sustainable load engineering",
    bio: "Pioneering green structural engineering with parametric computational optimization. Specialized in lightweight bamboo-steel hybrid framing, solar canopy integration, and LEED Platinum certifications.",
    location: "Bangalore, India",
    specializations: ["Green Engineering", "Parametric Structures", "Bamboo-Steel Hybrids", "LEED Certification"],
    rating: 4.8,
    reviewCount: 52,
    experience: "11+ years",
    verified: true,
    featured: false,
    completedProjects: 60,
    startingPrice: "₹8L",
    avgPricePerSqft: "₹380",
    services: [
      { id: "s45", name: "Green Structural Engineering", description: "Low carbon footprint structural calculations" },
      { id: "s46", name: "Parametric Truss Design", description: "Curvilinear robotic steel truss systems" },
    ],
    reviews: [],
    projects: [],
    house: houses.house6,
  },
  {
    id: "builder-18",
    name: "SteelEdge & UltraForm Products",
    company: "SteelEdge Infrastructure",
    category: "Supplier",
    coverImage: "/house4/transform-1.webp",
    tagline: "High-grade structural steel, composite decking & modular facades",
    bio: "Manufacturing certified high-yield corrosion-resistant steel I-beams, pre-engineered building components, and rapid modular framing systems for residential and commercial developers.",
    location: "Delhi NCR, India",
    specializations: ["High-Tensile Steel", "Pre-Engineered Systems", "Composite Decking", "Facade Brackets"],
    rating: 4.7,
    reviewCount: 94,
    experience: "16+ years",
    verified: true,
    featured: false,
    completedProjects: 150,
    startingPrice: "₹25L",
    avgPricePerSqft: "₹520",
    services: [
      { id: "s47", name: "Bulk Steel Fabrication", description: "Precision CNC cut structural members delivered on site" },
    ],
    reviews: [],
    projects: [],
  }
];

interface BuilderState {
  builders: Builder[];
  selectedBuilder: Builder | null;
  setSelectedBuilder: (builder: Builder | null) => void;
  getBuilderById: (id: string) => Builder | undefined;
  getFeaturedBuilders: () => Builder[];
  getByCategory: (category: ProfessionalCategory | "All") => Builder[];
  getCategories: () => ProfessionalCategory[];
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  builders,
  selectedBuilder: null,
  setSelectedBuilder: (builder) => set({ selectedBuilder: builder }),
  getBuilderById: (id) => get().builders.find((b) => b.id === id),
  getFeaturedBuilders: () => get().builders.filter((b) => b.featured),
  getByCategory: (category) =>
    category === "All"
      ? get().builders
      : get().builders.filter((b) => b.category === category),
  getCategories: () => {
    const cats = new Set(get().builders.map((b) => b.category));
    return Array.from(cats);
  },
}));
