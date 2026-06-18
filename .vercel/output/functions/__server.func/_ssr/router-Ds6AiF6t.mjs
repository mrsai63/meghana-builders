import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as useRouterState } from "../_libs/tanstack__react-router.mjs";
import { S as notFound } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import "../_libs/firebase.mjs";
import { g as get, r as ref, o as onValue, a as getDatabase, s as set } from "../_libs/firebase__database.mjs";
import { L as Lenis } from "../_libs/lenis.mjs";
import { S as ScrollTrigger, g as gsapWithCSS } from "../_libs/gsap.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { i as initializeApp } from "../_libs/firebase__app.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/faye-websocket.mjs";
import "net";
import "tls";
import "../_libs/websocket-driver.mjs";
import "events";
import "url";
import "../_libs/safe-buffer.mjs";
import "buffer";
import "../_libs/http-parser-js.mjs";
import "../_libs/websocket-extensions.mjs";
import "../_libs/firebase__util.mjs";
import "../_libs/firebase__logger.mjs";
import "../_libs/firebase__component.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/idb.mjs";
const firebaseConfig = {
  apiKey: "AIzaSyDpMWGFtnR4Ql2xbnaBYKgQTmYfv2ieNqY",
  authDomain: "mkmeghnabuilders.firebaseapp.com",
  databaseURL: "https://mkmeghnabuilders-default-rtdb.firebaseio.com",
  projectId: "mkmeghnabuilders",
  storageBucket: "mkmeghnabuilders.firebasestorage.app",
  messagingSenderId: "317798610131",
  appId: "1:317798610131:web:cf22fde86d8a48ba8dd026"
};
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const heroTower = "/assets/hero-tower-BFu4vc9Z.jpg";
const aboutFacade = "/assets/about-facade-dHz42gip.jpg";
const chairmanImg = "/assets/chairman-DoRbotCQ.jpg";
const pLuxury = "/assets/project-luxury-heights-BnbuxPvV.jpg";
const pSecretariat = "/assets/project-secretariat-D7nMEj55.jpg";
const pSunrise = "/assets/project-sunrise-CuF6xlsC.jpg";
const pCivic = "/assets/project-civic-C6o_k8m7.jpg";
const pVilla = "/assets/project-villa-khn-2Pro.jpg";
const pMeghana = "/assets/project-meghana-towers-C-hFzb5A.jpg";
const company = {
  name: "Meghana Builders",
  tagline: "Crafting Landmarks. Building Trust.",
  established: 2018,
  relaunch: 2025,
  city: "Hyderabad",
  phone: "+91 7096666669",
  whatsapp: "https://wa.me/917096666669",
  email: "info@meghanabuilders.com",
  address: {
    line1: "First Floor 101, Osadia Residency, Vilayath Manzil",
    line2: "County Club, Begumpet, Hyderabad 500016"
  },
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" }
  ]
};
const hero = {
  eyebrow: `Est. ${2018} — Relaunching 2025`,
  titleLines: ["We Don't Build", "Structures.", "We Sculpt", "Landmarks."],
  subtitle: "Premier residential & commercial construction in Hyderabad — blending architectural innovation with structural excellence.",
  primaryCta: { label: "Start Your Project", to: "/contact" },
  secondaryCta: { label: "Explore Work", to: "/projects" },
  image: heroTower,
  videoOpacity: 100,
  overlayOpacity: 30
};
const stats = [
  { value: 24, suffix: "+", label: "Landmark Projects" },
  { value: 1.2, suffix: "M sqft", label: "Built & Delivered" },
  { value: 7, suffix: "yrs", label: "Of Trusted Craft" },
  { value: 100, suffix: "%", label: "RERA Compliant" }
];
const about = {
  studioLocation: "Begumpet Studio, Hyderabad",
  eyebrow: "About the Atelier",
  title: "A studio of engineers, architects and obsessives.",
  body: [
    "Established in 2018 with a vision to transform the skyline of Hyderabad, Meghana Builders & Developers operates at the intersection of architectural innovation and structural engineering excellence.",
    "Relaunching in 2025 with renewed focus on sustainable practices, premium materials and unwavering commitment to delivery — from Musheerabad to Banjara Hills, every project bears our signature."
  ],
  pillars: [
    { title: "Mission", body: "Deliver superior value through innovation, quality, and timely completion — every structure built to stand the test of time." },
    { title: "Vision", body: "To be the preferred name for construction across Telangana — recognized for integrity and excellence in both private and public sectors." }
  ],
  image: aboutFacade,
  imageBanner: aboutFacade,
  headerEyebrow: "The Studio",
  headerTitle: "Engineered with discipline.",
  headerSubtitle: "Detailed with devotion.",
  narrativeEyebrow: "Brand Narrative",
  narrativeTitle: "Landmarks that define the city skyline.",
  aboutChairman: {
    eyebrow: "Letter from the Founder",
    title: "We measure success in trust, not in floors.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800&h=1000",
    name: "Mr. Manikanth Kondapally",
    role: "Founder & Chairman",
    paragraphs: [
      "Seven years ago, we began with a single conviction: that construction is a long covenant, not a transaction. Today, that conviction is concrete. Every beam we cast, every facade we finish, every key we hand over carries the weight of that promise.",
      "As we step forward, our ambition shifts toward sustainable architecture, green infrastructure, and 100% TS-RERA compliance. We want to design environments that outlast us, providing sanctuary for families and institutions alike."
    ],
    values: [
      { title: "Building Covenants", desc: "Every agreement is a lifetime promise of quality, safety, and delivery." },
      { title: "Premium Sourcing", desc: "No second-grade materials. Everything is verified by our in-house lab." },
      { title: "Generational Engineering", desc: "Structures built to endure environmental forces and stand for decades." }
    ]
  },
  philosophy: {
    eyebrow: "Atelier Philosophy",
    title: "Crafted with architectural discipline.",
    description: "We operate under a simple directive: build landmark structures that combine artistic grace, severe safety standards, and flawless temporal delivery.",
    items: [
      {
        num: "01",
        title: "Architectural Artistry",
        description: "Designing spatial narratives that transcend basic function. We create structures that fuse modern proportions, natural light, and premium, enduring aesthetics.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600"
      },
      {
        num: "02",
        title: "Structural Mastery",
        description: "Zero compromises on durability. We work with elite structural designers, applying seismic-grade foundations, reinforced grade-A steel, and heavy concrete verification.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800&h=600"
      },
      {
        num: "03",
        title: "Timeline Rigor",
        description: "Punctuality is engineered into our methodology. Every milestone is tracked, analyzed, and completed in coordination, preserving budgets and deadlines alike.",
        image: "https://images.unsplash.com/photo-1464938050520-50d49e70d503?auto=format&fit=crop&q=80&w=800&h=600"
      },
      {
        num: "04",
        title: "Vastu Harmonization",
        description: "Aligning architectural forms with natural flows. We seamlessly integrate traditional Vastu Shastra principles into premium layout grids for optimized prosperity and peace.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800&h=600"
      }
    ]
  },
  timeline: {
    eyebrow: "Historical Path",
    title: "Seven years of structural evolution.",
    milestones: [
      {
        year: "2018",
        title: "The Atelier's Foundation",
        description: "Founded with a single core belief: construction is a long-term contract of trust, not a mere transaction. Established our operations in Hyderabad.",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600&h=400"
      },
      {
        year: "2021",
        title: "Government & Civic Works",
        description: "Expanded capabilities into public sector infrastructure, engineering mixed-use administrative complexes and proving structural reliability.",
        image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&q=80&w=600&h=400"
      },
      {
        year: "2023",
        title: "High-Rise Sky Residences",
        description: "Delivered Luxury Heights in Banjara Hills, a 28-storey residential skyscraper framing the Hyderabad skyline with curtain-wall glazing.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600&h=400"
      },
      {
        year: "2025",
        title: "Atelier Relaunch & Green Initiative",
        description: "Relaunched the brand with sustainable architectural modeling, strictly vetted premium materials, and 100% transparent client communication.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600&h=400"
      },
      {
        year: "2026",
        title: "Next-Gen Curvilinear Landmark",
        description: "Initiated construction on Meghana Towers in Kavadiguda, a 34-storey curvilinear twin tower joined by a structural sky-bridge.",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600&h=400"
      }
    ]
  }
};
const chairman = {
  eyebrow: "Chairman's Note",
  name: "M. Krishna Reddy",
  title: "Founder & Chairman",
  quote: "We don't measure success in floors built. We measure it in the families who call our buildings home, and the institutions who trust us with their legacy.",
  message: "Seven years ago we began with a single conviction: construction is a covenant, not a transaction. Today, that promise is concrete in every structure we deliver.",
  image: chairmanImg
};
const projects = [
  {
    slug: "sabri-heights",
    name: "Meghana Sabri Heights",
    category: "Residential",
    status: "Ongoing",
    location: "Upperpally, Rajendra Nagar, Hyderabad",
    year: "2024–2026",
    image: pLuxury,
    description: "A premium residential tower featuring luxury 3 BHK apartments styled with modern spacing, green balconies, and panoramic natural light.",
    highlights: ["Premium 3 BHK apartments", "Seismic-grade foundation", "Under-construction block"],
    amenities: ["Landscaped garden", "Power backup", "Covered parking", "Modern lifts", "Rainwater harvesting"]
  },
  {
    slug: "brindavan",
    name: "Meghana Brindavan",
    category: "Residential",
    status: "Completed",
    location: "Malkajgiri, Secunderabad",
    year: "2022",
    image: pSunrise,
    description: "A beautiful gated residential community featuring 2 & 3 BHK apartments in Malkajgiri with rich landscaping, a clubhouse, and premium amenities.",
    highlights: ["2 & 3 BHK configurations", "Premium Secunderabad location", "Completed and hand-over done"],
    amenities: ["Central courtyard", "Children's play park", "Equipped clubhouse", "24/7 Security", "Jogging track"]
  },
  {
    slug: "marella-homes",
    name: "Meghana Marella Homes",
    category: "Residential",
    status: "Completed",
    location: "Malkajgiri, Secunderabad",
    year: "2023",
    image: pVilla,
    description: "Modern elite residential apartments offering maximum ventilation, Vastu compliance, and premium teak wood finishes in Malkajgiri.",
    highlights: ["100% Vastu-compliant layouts", "Premium interior teak woodwork", "Ready-to-move-in"],
    amenities: ["Intercom system", "Gymnasium", "RO water treatment", "CCTV surveillance", "Solar streetlights"]
  },
  {
    slug: "residency-gajularamaram",
    name: "Meghana Residency",
    category: "Residential",
    status: "Completed",
    location: "Gajularamaram, Hyderabad",
    year: "2021",
    image: pCivic,
    description: "A contemporary residential block in Gajularamaram featuring custom layout options, premium sanitaries, and proximity to major IT corridors.",
    highlights: ["Seismic-resistant design", "High quality marble floorings", "Excellent ventilation flow"],
    amenities: ["Underground cabling", "Gym room", "Multipurpose party hall", "Water purification plant"]
  },
  {
    slug: "hill-county",
    name: "Meghana Hill County",
    category: "Residential",
    status: "Completed",
    location: "Keesara, Hyderabad",
    year: "2020",
    image: pSecretariat,
    description: "An elite gated plot community in Keesara. Strategically developed residential layouts with wide blacktop roads, tree linings, and active water supply.",
    highlights: ["Premium gated layout plots", "Wide 40ft blacktop roads", "Clear title layouts"],
    amenities: ["Water overhead tanks", "Avenue plantations", "Children's park", "Underground drainage", "Walking track"]
  },
  {
    slug: "meghana-towers",
    name: "Meghana Towers",
    category: "Residential",
    status: "Upcoming",
    location: "Kavadiguda, Hyderabad",
    year: "2026",
    image: pMeghana,
    description: "Our flagship — twin curvilinear towers rising 34 floors above Kavadiguda, with a sky-bridge connecting both penthouses.",
    highlights: ["34-storey twin towers", "Sky-bridge penthouse", "Curtain-wall facade"],
    amenities: ["Sky-bridge", "Rooftop pool", "Spa", "Co-working lounge", "EV charging"]
  }
];
const services = [
  {
    name: "Specialized Construction",
    body: "End-to-end management of construction — from residential complexes to commercial infrastructure — with rigorous safety and quality standards."
  },
  {
    name: "Government Projects",
    body: "Trusted partners for public infrastructure development, with strict adherence to regulatory standards and timelines."
  },
  {
    name: "Civil Engineering",
    body: "Comprehensive civil engineering — structural design, site analysis, project planning, soil and foundation engineering."
  },
  {
    name: "Renovation & Interiors",
    body: "Transforming existing spaces with modern designs and premium finishes that breathe new life into your property."
  },
  {
    name: "Architectural Design",
    body: "Innovative blueprints with 3D modeling to visualize your project before the first brick is laid."
  },
  {
    name: "Structural Engineering",
    body: "Safety and durability through rigorous analysis and scientifically backed structural frameworks."
  },
  {
    name: "Project Management",
    body: "Oversee the full project lifecycle — timelines kept, budgets respected, quality non-negotiable."
  },
  {
    name: "Vastu Consultation",
    body: "Ancient Vastu Shastra principles integrated with modern architecture for spaces that feel as good as they look."
  },
  {
    name: "Joint Ventures",
    body: "Collaborate with landowners to develop premium properties — transparent deals, maximum value appreciation."
  }
];
const testimonials = [
  {
    body: "Meghana Builders delivered exactly what they promised. The attention to detail in our apartment is unmatched.",
    name: "Rajesh Kumar",
    role: "Homeowner, Luxury Heights"
  },
  {
    body: "As a designer, I appreciate their structural quality. It gave me the perfect canvas to create a beautiful home.",
    name: "Priya Reddy",
    role: "Interior Designer"
  },
  {
    body: "Professional, transparent, and timely. Their commercial spaces yield high returns due to the premium finish.",
    name: "Vikram Singh",
    role: "Commercial Investor"
  }
];
const whyUs = [
  { num: "01", title: "Transparent Process", body: "Every milestone tracked, every cost disclosed, every decision shared.", image: "https://images.unsplash.com/photo-1503387762-592dedb80256?auto=format&fit=crop&q=80&w=600&h=400" },
  { num: "02", title: "RERA Compliant", body: "All projects registered and delivered within statutory norms.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600&h=400" },
  { num: "03", title: "Premium Materials", body: "Specified, sourced and verified by our in-house quality team.", image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=600&h=400" },
  { num: "04", title: "On-Time Handover", body: "Schedule discipline is a craft. We treat your deadline as our reputation.", image: "https://images.unsplash.com/photo-1429497495508-c47178752432?auto=format&fit=crop&q=80&w=600&h=400" }
];
const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" }
];
const servicesPage = {
  eyebrow: "Capabilities",
  titleFirst: "From the first sketch",
  titleItalic: "to the final brick.",
  description: "A holistic, in-house approach — engineering, design, project management and finishes under one disciplined roof.",
  metrics: [
    { n: "9+", label: "Specialisations" },
    { n: "50+", label: "Projects Delivered" },
    { n: "7+", label: "Years of Excellence" }
  ]
};
const workflow = {
  eyebrow: "Our Methodology",
  title: "How we shape blueprints into concrete.",
  steps: [
    {
      num: "01",
      title: "Vastu & Site Audit",
      description: "We evaluate plot alignment, soil compaction, and perform Vastu audits before drawing the first line.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "02",
      title: "Architectural Concept",
      description: "Drafting initial floor plans, spatial distributions, and 3D visual concepts to walkthrough spatial layouts.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "03",
      title: "Structural Design",
      description: "Load calculations, seismic reinforcement modeling, and concrete/steel specifications verified by engineers.",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "04",
      title: "Regulatory Approvals",
      description: "Securing TS-RERA registrations, municipal permissions, environmental clearances, and safety approvals.",
      image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "05",
      title: "Foundation & Framing",
      description: "Excavation, piling, and casting the reinforced concrete column skeleton using heavy grade-A concrete.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "06",
      title: "Exterior & Facade",
      description: "Erecting robust masonry, high-performance curtain walls, and double-glazed facades for thermal efficiency.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "07",
      title: "Interior Integration",
      description: "Bespoke marble flooring, premium woodwork detailing, and advanced utilities configuration.",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      num: "08",
      title: "Covenant Handover",
      description: "Final quality assurance certification, utilities testing, cleanup, and handing over the keys to the client.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600&h=400"
    }
  ]
};
const projectsPage = {
  eyebrow: "Index",
  titleNormal: "Selected",
  titleItalic: "works."
};
const currentProjects = {
  eyebrow: "Active Portals",
  titleNormal: "Current",
  titleItalic: "Projects.",
  description: "Explore our active residential masterplans and luxury developer hubs live on the web. Click any card to launch their interactive portfolios.",
  items: [
    {
      name: "Meghana Builders Hub",
      description: "Our signature corporate development portfolio and apartment showcase portal.",
      url: "https://meghanabuilders.vercel.app/",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800&h=600"
    },
    {
      name: "Meghana Luxury Villas",
      description: "A boutique collection of signature gated villa communities and architectural designs.",
      url: "https://meghana-villas.lovable.app",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800&h=600"
    }
  ]
};
const flagshipLandmark = {
  eyebrow: "Flagship Landmark",
  titleNormal: "Meghana Towers:",
  titleItalic: "A new horizon.",
  description: "Our upcoming flagship residential project in Kavadiguda, rising 34 floors with structural twin towers connected by a bespoke, high-altitude sky bridge. Engineered with seismic-resilience and curtain-wall glazing framing panoramic city vistas.",
  image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800&h=600",
  metrics: [
    { label: "Elevation", value: "34 Floors" },
    { label: "Sky-Bridge", value: "Level 33" },
    { label: "Completion", value: "2026" }
  ]
};
const projectLiterature = {
  eyebrow: "Downloads",
  titleNormal: "Project",
  titleItalic: "Literature.",
  description: "Download high-resolution architectural specs, layout masterplans, and development details in PDF format.",
  brochures: [
    {
      name: "Meghana Towers Catalog",
      size: "PDF · 18.4 MB",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
      name: "Meghana Luxury Villas",
      size: "PDF · 14.2 MB",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
      name: "Corporate Profile 2026",
      size: "PDF · 8.7 MB",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600&h=800"
    }
  ]
};
const contactPage = {
  cover: {
    eyebrow: "Get in touch",
    titleNormal: "Let's draft",
    titleItalic: "something good."
  },
  enquiryEyebrow: "Enquiry",
  enquiryTitle: "Tell us about your project.",
  mapLabel: "Begumpet, Hyderabad 500016"
};
const faqs = {
  eyebrow: "Information Center",
  title: "Frequently asked questions.",
  description: "Clear answers regarding our certifications, operations, development capabilities, and structural quality assurances.",
  items: [
    {
      question: "Are your projects RERA certified?",
      answer: "Yes, 100% of our residential and commercial projects are registered under the Telangana State Real Estate Regulatory Authority (TS-RERA). We strictly comply with statutory disclosures and delivery timelines."
    },
    {
      question: "What is your primary area of operations?",
      answer: "We are proudly based in Hyderabad, Telangana. Our current developments span premier zones including Banjara Hills, Begumpet, Kavadiguda, Jubilee Hills, and Secunderabad."
    },
    {
      question: "Do you undertake joint venture developments?",
      answer: "Yes. We collaborate extensively with landowners for joint developments. We offer transparent profit/area-sharing models, premium architectural plans, and maximum capital appreciation."
    },
    {
      question: "How do you guarantee material and building quality?",
      answer: "We enforce severe laboratory testing for all cement and concrete mixes, source certified grade-A reinforcement steel, and run regular structural pressure tests verified by third-party auditing labs."
    }
  ]
};
const cta = {
  eyebrow: "Next chapter",
  titleNormal: "Have a plot, a vision, or a vacant floor?",
  titleItalic: "Let's talk.",
  primaryLabel: "Start your project",
  primaryTo: "/contact",
  secondaryLabel: "WhatsApp us",
  secondaryHref: "https://wa.me/917096666669"
};
const whyUsPage = {
  eyebrow: "Why Meghana",
  titleNormal: "Four principles.",
  titleItalic: "Zero compromises."
};
const projectsShowcase = {
  eyebrow: "Selected Work",
  titleNormal: "Landmarks",
  titleItalic: "in motion.",
  linkText: "Index of all work →"
};
const testimonialsPage = {
  eyebrow: "Client Stories",
  subtitle: "— voices from completed homes"
};
const preloader = {
  logs: [
    { threshold: 0, text: "casting concrete foundation..." },
    { threshold: 25, text: "framing seismic steel columns..." },
    { threshold: 50, text: "glazing curtain-wall facade..." },
    { threshold: 75, text: "harmonizing vastu grid lines..." },
    { threshold: 90, text: "loading structural assets..." },
    { threshold: 100, text: "building covenant initiated." }
  ]
};
const seo = {
  home: { title: "Meghana Builders — Crafting Landmarks in Hyderabad", description: "Premier residential, commercial & government construction in Hyderabad. Architectural innovation meets structural excellence. Est. 2018." },
  about: { title: "About — Meghana Builders", description: "Established in 2018, Meghana Builders & Developers operates at the intersection of architectural innovation and structural engineering excellence." },
  services: { title: "Services — Meghana Builders", description: "Specialized construction, government projects, civil engineering, renovation, architectural design, structural engineering, project management, Vastu, joint ventures." },
  projects: { title: "Projects — Meghana Builders", description: "Featured residential, government, commercial & interior projects across Hyderabad." },
  contact: { title: "Contact — Meghana Builders", description: "Get in touch with Meghana Builders. Phone, WhatsApp, email, or visit our office." },
  blog: { title: "Insights & Press — Meghana Builders", description: "Latest company news, design updates, and architectural engineering insights from our builders." }
};
const leaders = [
  {
    name: "Mr. Manikanth Kondapally",
    role: "Founder & Chairman",
    bio: "Driving the vision of Meghana Builders since 2018 with a dedication to structural honesty, long-term covenant value, and premium engineering standards.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800"
  },
  {
    name: "Ar. Ananya Sen",
    role: "Head of Architecture",
    bio: "Modernist architect specializing in spatial efficiency, natural light mapping, and contemporary facade design that integrates local materials.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800"
  },
  {
    name: "Er. Vikram Aditya",
    role: "Director of Engineering",
    bio: "Structural engineer with over 12 years of experience in heavy infrastructure, seismic design, and smart project management execution.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600&h=800"
  }
];
const partners = [
  { name: "Tata Steel", logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200&h=100" },
  { name: "Ultratech Cement", logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200&h=100" },
  { name: "Jindal Steel", logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200&h=100" }
];
const footer = {
  title: "Let's build something",
  italicTitle: "that outlasts us.",
  copyrightText: "Meghana Builders. All rights reserved.",
  creditText: "MADE BY ARANEA DEN"
};
const blogs = [
  {
    id: "blog-1",
    title: "The Future of Sustainable Construction in Hyderabad",
    slug: "future-of-sustainable-construction",
    summary: "How green building certifications (IGBC) and energy-efficient concrete structures are shifting high-rise designs in Hyderabad.",
    content: "Sustainable construction is no longer a luxury—it is a civic responsibility. In this article, we cover how Meghana Builders integrates high-performance double-glazed facades and recycled material fly-ash aggregates into our upcoming high-rise developments in Banjara Hills and Kavadiguda.\n\nBy leveraging localized procurement and energy auditing, our structures reduce operational greenhouse gas emissions by up to 25%. We align with the Indian Green Building Council (IGBC) guidelines, ensuring that the landmarks we construct contribute positively to the city's microclimate.",
    date: "2026-05-10",
    image: "https://images.unsplash.com/photo-1503387762-592dedb80256?auto=format&fit=crop&q=80&w=800&h=500",
    author: "Er. Vikram Aditya"
  },
  {
    id: "blog-2",
    title: "Vastu Shastra Principles in Modern Residential Grids",
    slug: "vastu-shastra-modern-grids",
    summary: "Fusing ancient spatial wisdom with contemporary open-plan floor grids for elevated prosperity and wellness.",
    content: "Integrative design is at the core of Meghana Builders' design philosophy. Vastu Shastra, when harmonized correctly with modern structural grids, creates spaces that are visually stunning and energetically balanced.\n\nWe examine key principles such as directional energy flows (e.g. northeast entrance mapping, kitchen orientation in the southeast Agni quadrant) and show how we discretely design load-bearing walls and glazing panels to respect these rules without sacrificing modern architectural aesthetics.",
    date: "2026-06-02",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800&h=500",
    author: "Mr. Manikanth Kondapally"
  }
];
const defaultContent = {
  company: { ...company, logo: "", favicon: "" },
  hero: { ...hero, backgroundType: "image", videoUrl: "" },
  stats,
  about,
  chairman,
  projects,
  services,
  testimonials,
  whyUs,
  nav,
  servicesPage,
  workflow,
  projectsPage,
  currentProjects,
  flagshipLandmark,
  projectLiterature,
  contactPage,
  faqs,
  cta,
  whyUsPage,
  projectsShowcase,
  testimonialsPage,
  preloader,
  seo,
  blogs,
  leaders,
  partners,
  footer
};
const ContentContext = reactExports.createContext(void 0);
function ContentProvider({ children }) {
  const [content, setContent] = reactExports.useState(defaultContent);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const siteContentRef = ref(database, "siteContent");
    const unsubscribe = onValue(siteContentRef, (snapshot) => {
      const dbData = snapshot.val();
      if (dbData) {
        const merged = {
          company: { ...defaultContent.company, ...dbData.company },
          hero: { ...defaultContent.hero, ...dbData.hero },
          stats: dbData.stats ? [...dbData.stats] : defaultContent.stats,
          about: {
            ...defaultContent.about,
            ...dbData.about,
            pillars: dbData.about?.pillars ? [...dbData.about.pillars] : defaultContent.about.pillars,
            body: dbData.about?.body ? [...dbData.about.body] : defaultContent.about.body,
            aboutChairman: {
              ...defaultContent.about.aboutChairman,
              ...dbData.about?.aboutChairman,
              paragraphs: dbData.about?.aboutChairman?.paragraphs ? [...dbData.about.aboutChairman.paragraphs] : defaultContent.about.aboutChairman.paragraphs,
              values: dbData.about?.aboutChairman?.values ? [...dbData.about.aboutChairman.values] : defaultContent.about.aboutChairman.values
            },
            philosophy: {
              ...defaultContent.about.philosophy,
              ...dbData.about?.philosophy,
              items: dbData.about?.philosophy?.items ? [...dbData.about.philosophy.items] : defaultContent.about.philosophy.items
            },
            timeline: {
              ...defaultContent.about.timeline,
              ...dbData.about?.timeline,
              milestones: dbData.about?.timeline?.milestones ? [...dbData.about.timeline.milestones] : defaultContent.about.timeline.milestones
            }
          },
          chairman: { ...defaultContent.chairman, ...dbData.chairman },
          projects: dbData.projects ? [...dbData.projects] : defaultContent.projects,
          services: dbData.services ? [...dbData.services] : defaultContent.services,
          testimonials: dbData.testimonials ? [...dbData.testimonials] : defaultContent.testimonials,
          whyUs: dbData.whyUs ? [...dbData.whyUs] : defaultContent.whyUs,
          nav: dbData.nav ? [...dbData.nav] : defaultContent.nav,
          servicesPage: {
            ...defaultContent.servicesPage,
            ...dbData.servicesPage,
            metrics: dbData.servicesPage?.metrics ? [...dbData.servicesPage.metrics] : defaultContent.servicesPage.metrics
          },
          workflow: {
            ...defaultContent.workflow,
            ...dbData.workflow,
            steps: dbData.workflow?.steps ? [...dbData.workflow.steps] : defaultContent.workflow.steps
          },
          projectsPage: { ...defaultContent.projectsPage, ...dbData.projectsPage },
          currentProjects: {
            ...defaultContent.currentProjects,
            ...dbData.currentProjects,
            items: dbData.currentProjects?.items ? [...dbData.currentProjects.items] : defaultContent.currentProjects.items
          },
          flagshipLandmark: {
            ...defaultContent.flagshipLandmark,
            ...dbData.flagshipLandmark,
            metrics: dbData.flagshipLandmark?.metrics ? [...dbData.flagshipLandmark.metrics] : defaultContent.flagshipLandmark.metrics
          },
          projectLiterature: {
            ...defaultContent.projectLiterature,
            ...dbData.projectLiterature,
            brochures: dbData.projectLiterature?.brochures ? [...dbData.projectLiterature.brochures] : defaultContent.projectLiterature.brochures
          },
          contactPage: {
            ...defaultContent.contactPage,
            ...dbData.contactPage,
            cover: { ...defaultContent.contactPage.cover, ...dbData.contactPage?.cover }
          },
          faqs: {
            ...defaultContent.faqs,
            ...dbData.faqs,
            items: dbData.faqs?.items ? [...dbData.faqs.items] : defaultContent.faqs.items
          },
          cta: { ...defaultContent.cta, ...dbData.cta },
          whyUsPage: { ...defaultContent.whyUsPage, ...dbData.whyUsPage },
          projectsShowcase: { ...defaultContent.projectsShowcase, ...dbData.projectsShowcase },
          testimonialsPage: { ...defaultContent.testimonialsPage, ...dbData.testimonialsPage },
          preloader: {
            ...defaultContent.preloader,
            ...dbData.preloader,
            logs: dbData.preloader?.logs ? [...dbData.preloader.logs] : defaultContent.preloader.logs
          },
          seo: {
            home: { ...defaultContent.seo.home, ...dbData.seo?.home },
            about: { ...defaultContent.seo.about, ...dbData.seo?.about },
            services: { ...defaultContent.seo.services, ...dbData.seo?.services },
            projects: { ...defaultContent.seo.projects, ...dbData.seo?.projects },
            contact: { ...defaultContent.seo.contact, ...dbData.seo?.contact },
            blog: { ...defaultContent.seo.blog, ...dbData.seo?.blog }
          },
          blogs: dbData.blogs ? [...dbData.blogs] : defaultContent.blogs,
          leaders: dbData.leaders ? [...dbData.leaders] : defaultContent.leaders,
          partners: dbData.partners ? [...dbData.partners] : defaultContent.partners,
          footer: { ...defaultContent.footer, ...dbData.footer }
        };
        setContent(merged);
      } else {
        setContent(defaultContent);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase fetch error, falling back to static content:", error);
      setContent(defaultContent);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  const saveContent = async (newContent) => {
    const siteContentRef = ref(database, "siteContent");
    await set(siteContentRef, newContent);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ContentContext.Provider, { value: { content, loading, saveContent }, children });
}
function useContent() {
  const context = reactExports.useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
}
const imageKitConfig = {
  urlEndpoint: "https://ik.imagekit.io/poojaMK",
  publicKey: "public_FSRoCNEyUnaqEixvLDRLgn6szhw="
  // Note: For security reasons, the private key (private_j5sZzXeoD3o...) 
  // must NOT be included in client-side code.
};
const assetMapping = {
  "/src/assets/hero-tower.jpg": heroTower,
  "hero-tower.jpg": heroTower,
  "/src/assets/about-facade.jpg": aboutFacade,
  "about-facade.jpg": aboutFacade,
  "/src/assets/chairman.jpg": chairmanImg,
  "chairman.jpg": chairmanImg,
  "/src/assets/project-luxury-heights.jpg": pLuxury,
  "project-luxury-heights.jpg": pLuxury,
  "/src/assets/project-secretariat.jpg": pSecretariat,
  "project-secretariat.jpg": pSecretariat,
  "/src/assets/project-sunrise.jpg": pSunrise,
  "project-sunrise.jpg": pSunrise,
  "/src/assets/project-civic.jpg": pCivic,
  "project-civic.jpg": pCivic,
  "/src/assets/project-villa.jpg": pVilla,
  "project-villa.jpg": pVilla,
  "/src/assets/project-meghana-towers.jpg": pMeghana,
  "project-meghana-towers.jpg": pMeghana
};
function ikUrl(path, transformations) {
  if (!path) return "";
  if (path.startsWith("data:")) {
    return path;
  }
  if (path.includes("pinterest.com")) {
    return assetMapping["/src/assets/about-facade.jpg"];
  }
  const isLocal = !path.startsWith("http://") && !path.startsWith("https://");
  if (isLocal) {
    if (assetMapping[path]) {
      return assetMapping[path];
    }
    const baseName = path.substring(Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1);
    if (assetMapping[baseName]) {
      return assetMapping[baseName];
    }
  }
  let cleanPath = "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    if (path.startsWith(imageKitConfig.urlEndpoint)) {
      cleanPath = path.substring(imageKitConfig.urlEndpoint.length);
    } else {
      return path;
    }
  } else {
    let fileName = path;
    if (path.includes("/") || path.includes("\\")) {
      const parts = path.split(/[/\\]/);
      fileName = parts[parts.length - 1];
      fileName = fileName.replace(/-[a-zA-Z0-9]{8}\.([a-zA-Z0-9]+)$/, ".$1");
    }
    cleanPath = fileName.startsWith("/") ? fileName : `/${fileName}`;
  }
  const baseUrl = `${imageKitConfig.urlEndpoint}${cleanPath}`;
  if (!transformations) {
    return baseUrl;
  }
  const params = [];
  if (transformations.width !== void 0) params.push(`w-${transformations.width}`);
  if (transformations.height !== void 0) params.push(`h-${transformations.height}`);
  if (transformations.quality !== void 0) params.push(`q-${transformations.quality}`);
  if (transformations.blur !== void 0) params.push(`bl-${transformations.blur}`);
  if (transformations.crop !== void 0) {
    const cropMap = {
      force: "fo",
      at_max: "at_max",
      at_least: "at_least",
      maintain_ratio: "maintain_ratio"
    };
    params.push(`cm-${cropMap[transformations.crop] || transformations.crop}`);
  }
  if (transformations.format && transformations.format !== "auto") {
    params.push(`f-${transformations.format}`);
  }
  if (params.length > 0) {
    return `${baseUrl}?tr=${params.join(",")}`;
  }
  return baseUrl;
}
const appCss = "/assets/styles-CXQxUR4Z.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
if (typeof window !== "undefined") {
  gsapWithCSS.registerPlugin(ScrollTrigger);
}
function SmoothScroll({ children }) {
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => {
      lenis.raf(time * 1e3);
    };
    gsapWithCSS.ticker.add(raf);
    gsapWithCSS.ticker.lagSmoothing(0);
    return () => {
      gsapWithCSS.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function Cursor() {
  const dotRef = reactExports.useRef(null);
  const ringRef = reactExports.useRef(null);
  const [hovering, setHovering] = reactExports.useState(false);
  const [hidden, setHidden] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 1024px)").matches) return;
    setHidden(false);
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
    };
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    const onOver = (e) => {
      const t = e.target;
      setHovering(!!t.closest("a, button, [data-cursor='hover']"));
    };
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);
  if (hidden) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: ringRef,
        "aria-hidden": true,
        className: "pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block",
        style: {
          width: hovering ? 64 : 32,
          height: hovering ? 64 : 32,
          border: `1px solid var(--color-gold)`,
          borderRadius: "9999px",
          transition: "width 0.3s, height 0.3s, background 0.3s",
          background: hovering ? "oklch(0.78 0.13 78 / 0.12)" : "transparent",
          mixBlendMode: "difference"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: dotRef,
        "aria-hidden": true,
        className: "pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block",
        style: {
          width: 4,
          height: 4,
          background: "var(--color-gold)",
          borderRadius: "9999px"
        }
      }
    )
  ] });
}
function Navigation() {
  const { content } = useContent();
  const { nav: nav2, company: company2 } = content;
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  reactExports.useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.header,
      {
        initial: { y: -30, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: { duration: 1, delay: 0.2, ease: [0.7, 0, 0.2, 1] },
        className: `fixed inset-x-0 z-50 transition-all duration-500 ease-in-out ${scrolled ? "top-0 lg:top-4 mx-auto w-full lg:w-[calc(100%-2.5rem)] lg:max-w-[1200px] lg:rounded-full border-b lg:border border-border/80 bg-background/65 backdrop-blur-xl shadow-[0_8px_32px_oklch(0_0_0_/_0.3)]" : "top-0 w-full border-b border-white/5 bg-background/25 backdrop-blur-md"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `mx-auto flex items-center justify-between transition-all duration-500 ${scrolled ? "px-6 py-2 lg:px-10" : "px-6 py-4 lg:px-12 lg:py-4"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "group flex items-center gap-3", children: [
            company2.logo ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: ikUrl(company2.logo, { height: 64 }),
                alt: company2.name,
                className: "h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-16 w-16 place-items-center border border-blue-500 text-blue-400 font-display text-xl transition-transform duration-300 group-hover:scale-105", children: "M" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden font-display text-base tracking-tight sm:block transition-transform duration-300 group-hover:translate-x-1", children: company2.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden items-center gap-10 lg:flex", children: nav2.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: item.to,
              activeOptions: { exact: item.to === "/" },
              className: "relative font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-all duration-300 hover:text-blue-400 py-2 group",
              activeProps: { className: "font-mono text-[11px] uppercase tracking-[0.22em] text-blue-500" },
              children: ({ isActive }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                item.label,
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute bottom-0 left-0 h-[1.5px] bg-blue-500 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}` })
              ] })
            },
            item.to
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden items-center gap-6 lg:flex", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `tel:${company2.phone}`,
                className: "font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-blue-400 transition-colors duration-300",
                children: company2.phone
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/contact",
                className: "relative overflow-hidden border border-blue-500 px-6 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-blue-400 transition-all duration-300 hover:text-white hover:border-blue-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] group",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 translate-y-full bg-blue-600 transition-transform duration-300 ease-out group-hover:translate-y-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: "Enquire" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => setOpen((v) => !v),
              "aria-label": "Menu",
              className: "relative grid h-10 w-10 place-items-center lg:hidden rounded-full border border-border/40 hover:border-blue-500/50 transition-colors duration-300",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute h-0.5 w-5 bg-foreground transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute h-0.5 w-5 bg-foreground transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}` })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
        className: "fixed inset-x-0 top-[70px] z-40 border-b border-border/80 bg-background/70 backdrop-blur-xl lg:hidden shadow-[0_8px_32px_0_oklch(0_0_0_/_0.3)]",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col px-6 py-8", children: [
          nav2.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: item.to,
              activeOptions: { exact: item.to === "/" },
              className: "border-b border-border py-5 font-display text-3xl flex items-center transition-all duration-300 hover:text-blue-400 hover:pl-4",
              activeProps: { className: "border-b border-border py-5 font-display text-3xl flex items-center text-blue-500 hover:pl-4" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mr-3 font-mono text-xs text-blue-500", children: [
                  "0",
                  i + 1
                ] }),
                item.label
              ]
            },
            item.to
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `tel:${company2.phone}`,
              className: "mt-8 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground",
              children: company2.phone
            }
          )
        ] })
      }
    ) })
  ] });
}
function Footer() {
  const { content } = useContent();
  const { company: company2, nav: nav2 } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "relative border-t border-border bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid-overlay absolute inset-0 opacity-30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-[1600px] px-6 py-10 lg:px-12 lg:py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-eyebrow", children: [
            company2.city,
            ", India"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 text-display-lg text-balance", children: [
            content.footer?.title || "Let's build something",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: content.footer?.italicTitle || "that outlasts us." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/contact",
              className: "mt-10 inline-flex items-center gap-3 border-b border-gold pb-2 font-mono text-xs uppercase tracking-[0.22em] text-gold",
              children: [
                "Start a project",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "→" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 sm:grid-cols-3 lg:col-span-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow mb-5", children: "Studio" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 text-sm text-muted-foreground", children: nav2.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: n.to, className: "hover:text-foreground", children: n.label }) }, n.to)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow mb-5", children: "Contact" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${company2.phone}`, children: company2.phone }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${company2.email}`, children: company2.email }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: company2.whatsapp, children: "WhatsApp" }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow mb-5", children: "Follow" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 text-sm text-muted-foreground", children: company2.social.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: s.href, className: "hover:text-foreground", children: s.label }) }, s.label)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20 flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " ",
            content.footer?.copyrightText || `${company2.name}. All rights reserved.`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", className: "hover:text-gold transition-colors font-mono text-[9px] uppercase tracking-[0.22em]", children: content.footer?.creditText || "MADE BY ARANEA DEN" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono uppercase tracking-[0.22em]", children: [
          company2.address.line1,
          " · ",
          company2.address.line2
        ] })
      ] })
    ] })
  ] });
}
function Preloader({ onComplete }) {
  const { content } = useContent();
  const [progress, setProgress] = reactExports.useState(0);
  const [logIndex, setLogIndex] = reactExports.useState(0);
  const [isAnimatingOut, setIsAnimatingOut] = reactExports.useState(false);
  const logs = content.preloader.logs;
  reactExports.useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);
  reactExports.useEffect(() => {
    let duration = 2400;
    let intervalTime = 25;
    let step = 100 / (duration / intervalTime);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + step + Math.random() * 2, 100);
        if (next === 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsAnimatingOut(true);
          }, 400);
          setTimeout(() => {
            onComplete();
          }, 1450);
        }
        return next;
      });
    }, intervalTime);
    return () => clearInterval(timer);
  }, [onComplete]);
  reactExports.useEffect(() => {
    const nextIndex = logs.findIndex((log, idx) => {
      const nextLog = logs[idx + 1];
      return progress >= log.threshold && (!nextLog || progress < nextLog.threshold);
    });
    if (nextIndex !== -1 && nextIndex !== logIndex) {
      setLogIndex(nextIndex);
    }
  }, [progress, logIndex]);
  const cubicEase = [0.76, 0, 0.24, 1];
  const columnVariants = (direction) => ({
    initial: { y: "0%" },
    animate: {
      y: isAnimatingOut ? direction === "up" ? "-100%" : "100%" : "0%",
      transition: {
        duration: 0.95,
        ease: cubicEase
      }
    }
  });
  const contentVariants = {
    initial: { opacity: 1, scale: 1 },
    animate: {
      opacity: isAnimatingOut ? 0 : 1,
      scale: isAnimatingOut ? 0.96 : 1,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-transparent pointer-events-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex pointer-events-auto z-10 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: columnVariants("up"),
          initial: "initial",
          animate: "animate",
          className: "w-1/4 h-full bg-background border-r border-border/10"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: columnVariants("down"),
          initial: "initial",
          animate: "animate",
          className: "w-1/4 h-full bg-background border-r border-border/10",
          style: { transitionDelay: "75ms" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: columnVariants("up"),
          initial: "initial",
          animate: "animate",
          className: "w-1/4 h-full bg-background border-r border-border/10",
          style: { transitionDelay: "150ms" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: columnVariants("down"),
          initial: "initial",
          animate: "animate",
          className: "w-1/4 h-full bg-background",
          style: { transitionDelay: "225ms" }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        variants: contentVariants,
        initial: "initial",
        animate: "animate",
        className: "relative z-20 flex flex-col items-center justify-center max-w-lg px-6 text-center pointer-events-auto",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-10 grid-overlay opacity-25 pointer-events-none -z-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-64 h-64 relative mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 150", className: "w-full h-full text-blue-500/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.line,
                {
                  x1: "10",
                  y1: "140",
                  x2: "90",
                  y2: "140",
                  stroke: "currentColor",
                  strokeWidth: "0.8",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { duration: 1 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.rect,
                {
                  x: "22",
                  y: "30",
                  width: "18",
                  height: "110",
                  stroke: "currentColor",
                  strokeWidth: "0.8",
                  fill: "none",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { duration: 1.8, ease: "easeInOut" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.rect,
                {
                  x: "60",
                  y: "40",
                  width: "18",
                  height: "100",
                  stroke: "currentColor",
                  strokeWidth: "0.8",
                  fill: "none",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { duration: 2, ease: "easeInOut" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.path,
                {
                  d: "M 40 45 L 60 45 M 40 51 L 60 51",
                  stroke: "#3a86c8",
                  strokeWidth: "0.6",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { delay: 1.2, duration: 0.6 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.path,
                {
                  d: "M 40 45 L 60 51 M 60 45 L 40 51",
                  stroke: "#3a86c8",
                  strokeWidth: "0.3",
                  opacity: "0.6",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { delay: 1.4, duration: 0.6 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.path,
                {
                  d: "M 22 30 L 40 50 M 40 50 L 22 70 M 22 70 L 40 90 M 40 90 L 22 110 M 22 110 L 40 130",
                  stroke: "currentColor",
                  strokeWidth: "0.4",
                  opacity: "0.35",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { duration: 2.2 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.path,
                {
                  d: "M 60 40 L 78 60 M 78 60 L 60 80 M 60 80 L 78 100 M 78 100 L 60 120 M 60 120 L 78 140",
                  stroke: "currentColor",
                  strokeWidth: "0.4",
                  opacity: "0.35",
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { duration: 2.4 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.line, { x1: "16", y1: "30", x2: "22", y2: "30", stroke: "#3a86c8", strokeWidth: "0.5", initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { delay: 1 } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.line, { x1: "16", y1: "85", x2: "22", y2: "85", stroke: "#3a86c8", strokeWidth: "0.5", initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { delay: 1.3 } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.line, { x1: "78", y1: "40", x2: "84", y2: "40", stroke: "#3a86c8", strokeWidth: "0.5", initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { delay: 1.1 } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.line, { x1: "78", y1: "90", x2: "84", y2: "90", stroke: "#3a86c8", strokeWidth: "0.5", initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { delay: 1.4 } })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute w-1.5 h-1.5 bg-blue-400 rounded-full blur-[1px]",
                style: { left: "40%", top: "30%" },
                animate: { scale: [1, 1.8, 1], opacity: [0.5, 1, 0.5] },
                transition: { duration: 1.5, repeat: Infinity }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute w-1.5 h-1.5 bg-blue-400 rounded-full blur-[1px]",
                style: { left: "60%", top: "27%" },
                animate: { scale: [1.8, 1, 1.8], opacity: [1, 0.5, 1] },
                transition: { duration: 1.5, repeat: Infinity, delay: 0.55 }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute w-1.5 h-1.5 bg-blue-400 rounded-full blur-[1px]",
                style: { left: "50%", top: "33%" },
                animate: { scale: [1, 1.6, 1], opacity: [0.4, 0.9, 0.4] },
                transition: { duration: 1.2, repeat: Infinity, delay: 0.8 }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative font-display text-4xl lg:text-5xl tracking-widest text-foreground mb-6", children: [
            Math.floor(progress).toString().padStart(3, "0"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs uppercase tracking-[0.2em] text-blue-500 ml-1", children: "%" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 h-[1px] bg-border/25 relative overflow-hidden mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute top-0 bottom-0 left-0 bg-blue-500",
              style: { width: `${progress}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-muted-foreground w-72 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.p,
            {
              initial: { y: 8, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { duration: 0.25, ease: "easeOut" },
              className: progress >= 100 ? "text-blue-400 font-medium" : "",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-500 mr-2", children: ">" }),
                logs[logIndex]?.text
              ]
            },
            logIndex
          ) })
        ]
      }
    )
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-display-md", children: "Off the blueprint." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "This page isn't part of the structure. Let's get you back to the lobby." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "mt-8 inline-block border border-gold px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-background",
        children: "Return Home"
      }
    )
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Error" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-display-md", children: "Something didn't render." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "A small fault in the framework. We can try again." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "border border-gold px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-background",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "border border-border px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] hover:border-foreground",
          children: "Home"
        }
      )
    ] })
  ] }) });
}
const Route$a = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Meghana Builders — Crafting Landmarks in Hyderabad" },
      { name: "description", content: "Premier residential, commercial & government construction in Hyderabad. Architectural innovation meets structural excellence. Est. 2018." },
      { name: "author", content: "Meghana Builders & Developers" },
      { name: "theme-color", content: "#211b14" },
      { property: "og:title", content: "Meghana Builders — Crafting Landmarks" },
      { property: "og:description", content: "Premier residential & commercial construction in Hyderabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", className: "light", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function FaviconWrapper({ children }) {
  const { content } = useContent();
  const { company: company2 } = content;
  reactExports.useEffect(() => {
    if (company2.favicon) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.getElementsByTagName("head")[0].appendChild(link);
      }
      link.href = ikUrl(company2.favicon);
    }
  }, [company2.favicon]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function RootComponent() {
  const { queryClient } = Route$a.useRouteContext();
  const [showPreloader, setShowPreloader] = reactExports.useState(true);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContentProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(FaviconWrapper, { children: [
    showPreloader && /* @__PURE__ */ jsxRuntimeExports.jsx(Preloader, { onComplete: () => setShowPreloader(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SmoothScroll, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Cursor, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
    ] })
  ] }) }) });
}
const BASE_URL = "";
const Route$9 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = ["/", "/about", "/projects", "/services", "/contact"];
        const projectSlugs = [
          "luxury-heights",
          "telangana-secretariat",
          "sunrise-residency",
          "civic-center-complex",
          "villa-renovation",
          "meghana-towers"
        ];
        const all = [
          ...paths.map((p) => ({ path: p, changefreq: "weekly", priority: p === "/" ? "1.0" : "0.8" })),
          ...projectSlugs.map((s) => ({ path: `/projects/${s}`, changefreq: "monthly", priority: "0.7" }))
        ];
        const urls = all.map(
          (e) => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
        );
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const $$splitComponentImporter$8 = () => import("./services-DAZJbEEq.mjs");
const Route$8 = createFileRoute("/services")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return {
        seo: dbData?.seo || defaultContent.seo
      };
    } catch (e) {
      return {
        seo: defaultContent.seo
      };
    }
  },
  head: ({
    loaderData
  }) => {
    const seo2 = loaderData?.seo || defaultContent.seo;
    return {
      meta: [{
        title: seo2.services.title
      }, {
        name: "description",
        content: seo2.services.description
      }, {
        property: "og:title",
        content: seo2.services.title
      }, {
        property: "og:description",
        content: seo2.services.description
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./contact-CX9B3Pt-.mjs");
const Route$7 = createFileRoute("/contact")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return {
        seo: dbData?.seo || defaultContent.seo
      };
    } catch (e) {
      return {
        seo: defaultContent.seo
      };
    }
  },
  head: ({
    loaderData
  }) => {
    const seo2 = loaderData?.seo || defaultContent.seo;
    return {
      meta: [{
        title: seo2.contact.title
      }, {
        name: "description",
        content: seo2.contact.description
      }, {
        property: "og:title",
        content: seo2.contact.title
      }, {
        property: "og:description",
        content: seo2.contact.description
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./admin-BVS5xSwp.mjs");
const Route$6 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "CMS Control Panel — Meghana Builders"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./about-DgZncVVU.mjs");
const Route$5 = createFileRoute("/about")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return {
        seo: dbData?.seo || defaultContent.seo
      };
    } catch (e) {
      return {
        seo: defaultContent.seo
      };
    }
  },
  head: ({
    loaderData
  }) => {
    const seo2 = loaderData?.seo || defaultContent.seo;
    return {
      meta: [{
        title: seo2.about.title
      }, {
        name: "description",
        content: seo2.about.description
      }, {
        property: "og:title",
        content: seo2.about.title
      }, {
        property: "og:description",
        content: seo2.about.description
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./index-iw2Orm_b.mjs");
const Route$4 = createFileRoute("/")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return {
        seo: dbData?.seo || defaultContent.seo
      };
    } catch (e) {
      return {
        seo: defaultContent.seo
      };
    }
  },
  head: ({
    loaderData
  }) => {
    const seo2 = loaderData?.seo || defaultContent.seo;
    return {
      meta: [{
        title: seo2.home.title
      }, {
        name: "description",
        content: seo2.home.description
      }, {
        property: "og:title",
        content: seo2.home.title
      }, {
        property: "og:description",
        content: seo2.home.description
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./projects.index-CBdhgW4H.mjs");
const Route$3 = createFileRoute("/projects/")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return {
        seo: dbData?.seo || defaultContent.seo
      };
    } catch (e) {
      return {
        seo: defaultContent.seo
      };
    }
  },
  head: ({
    loaderData
  }) => {
    const seo2 = loaderData?.seo || defaultContent.seo;
    return {
      meta: [{
        title: seo2.projects.title
      }, {
        name: "description",
        content: seo2.projects.description
      }, {
        property: "og:title",
        content: seo2.projects.title
      }, {
        property: "og:description",
        content: seo2.projects.description
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./blog.index-CAv8aJsx.mjs");
const Route$2 = createFileRoute("/blog/")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return {
        seo: dbData?.seo || defaultContent.seo
      };
    } catch (e) {
      return {
        seo: defaultContent.seo
      };
    }
  },
  head: ({
    loaderData
  }) => {
    const seo2 = loaderData?.seo || defaultContent.seo;
    const blogSeo = seo2.blog || defaultContent.seo.blog || {
      title: "Insights — Meghana Builders",
      description: "Latest construction and architecture updates."
    };
    return {
      meta: [{
        title: blogSeo.title
      }, {
        name: "description",
        content: blogSeo.description
      }, {
        property: "og:title",
        content: blogSeo.title
      }, {
        property: "og:description",
        content: blogSeo.description
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitNotFoundComponentImporter$1 = () => import("./projects._slug-CzuDb_oS.mjs");
const $$splitComponentImporter$1 = () => import("./projects._slug-BQ_gzA6V.mjs");
const Route$1 = createFileRoute("/projects/$slug")({
  loader: async ({
    params
  }) => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      const dbProjects = dbData?.projects || defaultContent.projects;
      const project = dbProjects.find((p) => p.slug === params.slug);
      if (!project) throw notFound();
      return {
        project,
        slug: params.slug
      };
    } catch (e) {
      const project = projects.find((p) => p.slug === params.slug);
      if (!project) throw notFound();
      return {
        project,
        slug: params.slug
      };
    }
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData ? [{
      title: `${loaderData.project.name} — Meghana Builders`
    }, {
      name: "description",
      content: loaderData.project.description
    }, {
      property: "og:title",
      content: `${loaderData.project.name} — Meghana Builders`
    }, {
      property: "og:description",
      content: loaderData.project.description
    }, {
      property: "og:image",
      content: ikUrl(loaderData.project.image)
    }] : []
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
const $$splitNotFoundComponentImporter = () => import("./blog._slug-B3RmbJR2.mjs");
const $$splitComponentImporter = () => import("./blog._slug-CNSQm58v.mjs");
const Route = createFileRoute("/blog/$slug")({
  loader: async ({
    params
  }) => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      const dbBlogs = dbData?.blogs || defaultContent.blogs;
      const post = dbBlogs.find((b) => b.slug === params.slug);
      if (!post) throw notFound();
      return {
        post,
        slug: params.slug
      };
    } catch (e) {
      const post = blogs.find((b) => b.slug === params.slug);
      if (!post) throw notFound();
      return {
        post,
        slug: params.slug
      };
    }
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData ? [{
      title: `${loaderData.post.title} — Meghana Builders`
    }, {
      name: "description",
      content: loaderData.post.summary
    }, {
      property: "og:title",
      content: `${loaderData.post.title} — Meghana Builders`
    }, {
      property: "og:description",
      content: loaderData.post.summary
    }, {
      property: "og:image",
      content: ikUrl(loaderData.post.image)
    }] : []
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
const SitemapDotxmlRoute = Route$9.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$a
});
const ServicesRoute = Route$8.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$a
});
const ContactRoute = Route$7.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$a
});
const AdminRoute = Route$6.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$a
});
const AboutRoute = Route$5.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$a
});
const IndexRoute = Route$4.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$a
});
const ProjectsIndexRoute = Route$3.update({
  id: "/projects/",
  path: "/projects/",
  getParentRoute: () => Route$a
});
const BlogIndexRoute = Route$2.update({
  id: "/blog/",
  path: "/blog/",
  getParentRoute: () => Route$a
});
const ProjectsSlugRoute = Route$1.update({
  id: "/projects/$slug",
  path: "/projects/$slug",
  getParentRoute: () => Route$a
});
const BlogSlugRoute = Route.update({
  id: "/blog/$slug",
  path: "/blog/$slug",
  getParentRoute: () => Route$a
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  ContactRoute,
  ServicesRoute,
  SitemapDotxmlRoute,
  BlogSlugRoute,
  ProjectsSlugRoute,
  BlogIndexRoute,
  ProjectsIndexRoute
};
const routeTree = Route$a._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$1 as R,
  defaultContent as a,
  imageKitConfig as b,
  Route as c,
  database as d,
  ikUrl as i,
  router as r,
  useContent as u
};
