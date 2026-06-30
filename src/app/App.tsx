import { useState, useMemo, useRef, useEffect } from "react";
import {
  Search, X, Edit2, Save, Home, Building2,
  Factory, ShoppingBag, HotelIcon, Stethoscope, GraduationCap,
  Milestone, ImageOff, BarChart2, BookOpen, ArrowLeft,
  MapPin, Calendar, User, Tag, ChevronRight, Play,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

type ProductType = "CGpath" | "Movie" | "Capture Enscape" | "Capture Lumion";
type Category =
  | "Residential"
  | "Factory"
  | "Office"
  | "Commercial"
  | "Hotel"
  | "Hospital"
  | "School"
  | "Infrastructure";
type Tab = "Library" | "Statistics";

interface VideoItem {
  title: string;
  description: string;
  thumbnail: string;
}

interface Project {
  id: string;
  name: string;
  category: Category;
  productType: ProductType;
  location: string;
  year: number;
  client: string;
  description: string;
  imageUrl: string;
  images?: string[];
  videos?: VideoItem[];
}

const CATEGORY_META: Record<Category, { icon: React.ReactNode; color: string; bg: string }> = {
  Residential: { icon: <Home size={13} />, color: "#2a9178", bg: "#eaf6f3" },
  Factory: { icon: <Factory size={13} />, color: "#b85a2a", bg: "#fdf0e9" },
  Office: { icon: <Building2 size={13} />, color: "#2a5ab8", bg: "#eaf0fd" },
  Commercial: { icon: <ShoppingBag size={13} />, color: "#8a2ab8", bg: "#f5eafd" },
  Hotel: { icon: <HotelIcon size={13} />, color: "#b8922e", bg: "#fdf5e4" },
  Hospital: { icon: <Stethoscope size={13} />, color: "#2a8a2a", bg: "#eaf5ea" },
  School: { icon: <GraduationCap size={13} />, color: "#8a8a2a", bg: "#f5f5ea" },
  Infrastructure: { icon: <Milestone size={13} />, color: "#7a5a3a", bg: "#f5efea" },
};

const PRODUCT_COLORS: Record<ProductType, string> = {
  "CGpath": "rgba(11,92,255,0.12)",
  "Movie": "rgba(79,125,201,0.12)",
  "Capture Enscape": "rgba(42,145,120,0.12)",
  "Capture Lumion": "rgba(184,90,42,0.12)",
};
const PRODUCT_TEXT: Record<ProductType, string> = {
  "CGpath": "#0b5cff",
  "Movie": "#4f7dc9",
  "Capture Enscape": "#2a9178",
  "Capture Lumion": "#b85a2a",
};

const CATEGORIES: Category[] = [
  "Residential", "Factory", "Office", "Commercial",
  "Hotel", "Hospital", "School", "Infrastructure",
];
const PRODUCT_TYPES: ProductType[] = ["CGpath", "Movie", "Capture Enscape", "Capture Lumion"];

const INITIAL_PROJECTS: Project[] = [
  {
    id: "1",
    name: "Vinhomes Ocean Park 3",
    category: "Residential",
    productType: "CGpath",
    location: "Hanoi, Vietnam",
    year: 2024,
    client: "Vinhomes JSC",
    description: "Large-scale coastal urban district spanning 1,200 ha with integrated seafront promenade and artificial lake system.",
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=500&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=750&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=530&fit=crop&auto=format",
    ],
  },
  {
    id: "2",
    name: "Masterise Grand Marina Saigon",
    category: "Commercial",
    productType: "Movie",
    location: "Ho Chi Minh City",
    year: 2024,
    client: "Masterise Group",
    description: "High-end architectural film for a 42-storey Marina complex located in the heart of District 1.",
    imageUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&h=700&fit=crop&auto=format",
    videos: [
      {
        title: "Grand Marina – Full Architectural Film",
        description: "A cinematic journey through the 42-storey tower, capturing the facade, lobby atrium, and panoramic sky amenities at dusk.",
        thumbnail: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Marina District Masterplan Overview",
        description: "Aerial walkthrough of the broader marina district, showcasing waterfront connectivity and public promenade design.",
        thumbnail: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Interior Lifestyle — Penthouse Collection",
        description: "Intimate interior film highlighting bespoke penthouse finishes, floor-to-ceiling glazing, and curated furniture selections.",
        thumbnail: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&h=500&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "3",
    name: "VinFast Electric Vehicle Plant",
    category: "Factory",
    productType: "Capture Lumion",
    location: "Hai Phong, Vietnam",
    year: 2023,
    client: "VinFast Manufacturing",
    description: "Modern EV manufacturing plant covering 335 ha within the Dinh Vu–Cat Hai economic zone.",
    imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1565008887967-7f3f4e6f2a12?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600&h=740&fit=crop&auto=format",
    ],
  },
  {
    id: "4",
    name: "Techcombank Headquarters",
    category: "Office",
    productType: "CGpath",
    location: "Hanoi, Vietnam",
    year: 2023,
    client: "Techcombank",
    description: "25-storey reflective glass headquarters featuring a LEED Gold green architecture solution.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600&h=780&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&h=520&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&h=750&fit=crop&auto=format",
    ],
  },
  {
    id: "5",
    name: "InterContinental Phu Quoc",
    category: "Hotel",
    productType: "Movie",
    location: "Phu Quoc Island",
    year: 2024,
    client: "IHG Hotels & Resorts",
    description: "5-star 459-room resort evoking Mediterranean harbour architecture set against a tropical bay.",
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c4a49f5c?w=1200&h=700&fit=crop&auto=format",
    videos: [
      {
        title: "InterContinental Phu Quoc — Resort Overview",
        description: "Sweeping drone and ground-level footage capturing the harbour village layout, pool terraces, and beachfront villas at golden hour.",
        thumbnail: "https://images.unsplash.com/photo-1551882547-ff40c4a49f5c?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Room & Suite Collection",
        description: "Interior cinematography of the signature overwater suites, showcasing natural materials, sea-view terraces, and ambient lighting.",
        thumbnail: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900&h=500&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "6",
    name: "Vinmec Times City Hospital",
    category: "Hospital",
    productType: "Capture Enscape",
    location: "Hanoi, Vietnam",
    year: 2023,
    client: "Vinmec Healthcare",
    description: "JCI-accredited 600-bed international hospital with a fully contactless patient circulation system.",
    imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=900&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=740&fit=crop&auto=format",
    ],
  },
  {
    id: "7",
    name: "FPT University Da Nang Campus",
    category: "School",
    productType: "Capture Lumion",
    location: "Da Nang, Vietnam",
    year: 2023,
    client: "FPT Education",
    description: "30-ha university campus integrating creative makerspaces, an AI research centre, and smart dormitories.",
    imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&h=580&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=860&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=600&h=740&fit=crop&auto=format",
    ],
  },
  {
    id: "8",
    name: "Long Thanh International Airport",
    category: "Infrastructure",
    productType: "Movie",
    location: "Dong Nai, Vietnam",
    year: 2024,
    client: "ACV – Airports Corporation",
    description: "Terminal T1 with a capacity of 25 million passengers per year; roof canopy inspired by the Vietnamese lotus.",
    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=700&fit=crop&auto=format",
    videos: [
      {
        title: "Long Thanh — Terminal T1 Flythrough",
        description: "Full architectural animation of Terminal T1, tracing the passenger journey from drop-off through departure gates.",
        thumbnail: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Structural & Facade System",
        description: "Technical visualisation focusing on the lotus-inspired roof canopy, steel lattice structure, and natural light diffusion strategy.",
        thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=500&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "9",
    name: "Ecopark Green Township",
    category: "Residential",
    productType: "Capture Enscape",
    location: "Hung Yen, Vietnam",
    year: 2023,
    client: "Ecopark Corporation",
    description: "500-ha eco-township with 60% green coverage and a fully pedestrian-separated circulation network.",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=820&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=880&h=520&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=600&h=740&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=820&h=500&fit=crop&auto=format",
    ],
  },
  {
    id: "10",
    name: "Aeon Mall Ha Dong",
    category: "Commercial",
    productType: "CGpath",
    location: "Hanoi, Vietnam",
    year: 2024,
    client: "Aeon Vietnam",
    description: "120,000 m² Japanese lifestyle destination mall with a rooftop garden plaza and experiential retail zones.",
    imageUrl: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=880&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=600&h=760&fit=crop&auto=format",
    ],
  },
  {
    id: "11",
    name: "Samsung R&D Center",
    category: "Factory",
    productType: "Capture Enscape",
    location: "Thai Nguyen, Vietnam",
    year: 2023,
    client: "Samsung Electronics",
    description: "70-ha research and development complex for next-generation chip and display manufacturing.",
    imageUrl: "https://images.unsplash.com/photo-1565008887967-7f3f4e6f2a12?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1565008887967-7f3f4e6f2a12?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=620&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=880&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=750&fit=crop&auto=format",
    ],
  },
  {
    id: "12",
    name: "Lotte Center Hanoi Expansion",
    category: "Office",
    productType: "Movie",
    location: "Hanoi, Vietnam",
    year: 2024,
    client: "Lotte Properties",
    description: "65-storey Grade-A mixed-use tower with panoramic views over West Lake and a rooftop observation deck.",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=700&fit=crop&auto=format",
    videos: [
      {
        title: "Lotte Center — Tower Identity Film",
        description: "Brand film presenting the tower as a West Lake landmark, with time-lapse sequences from ground level to the observation deck.",
        thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Grade-A Office Floors Walkthrough",
        description: "Detailed interior animation of typical office floors, meeting suites, and the sky lobby on level 40.",
        thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Retail Podium & Public Plaza",
        description: "Ground-level film of the retail podium, outdoor plaza, and connection to the existing Lotte Mall.",
        thumbnail: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=900&h=500&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "13",
    name: "Four Seasons Nam Hai Expansion",
    category: "Hotel",
    productType: "Capture Enscape",
    location: "Hoi An, Vietnam",
    year: 2023,
    client: "Four Seasons Hotels",
    description: "Extension of the 5-star beachfront resort adding 40 private pool villas and a natural wellness spa.",
    imageUrl: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1551882547-ff40c4a49f5c?w=600&h=820&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=880&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=760&fit=crop&auto=format",
    ],
  },
  {
    id: "14",
    name: "Cho Ray Hospital Phase 3",
    category: "Hospital",
    productType: "CGpath",
    location: "Ho Chi Minh City",
    year: 2024,
    client: "Ministry of Health",
    description: "Phase 3 expansion of the largest hospital in southern Vietnam, adding 1,000 beds and a modern oncology centre.",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&h=580&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=620&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=880&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&h=760&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=820&h=520&fit=crop&auto=format",
    ],
  },
  {
    id: "15",
    name: "VinUniversity Science Park",
    category: "School",
    productType: "Movie",
    location: "Hanoi, Vietnam",
    year: 2024,
    client: "VinUniversity",
    description: "45-ha science research campus linked with Cornell University, featuring an integrated startup incubator.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=700&fit=crop&auto=format",
    videos: [
      {
        title: "Science Park — Campus Vision Film",
        description: "Architectural film presenting the 45-ha masterplan, from the central science quad to research tower clusters.",
        thumbnail: "https://images.unsplash.com/photo-1562774053-701939374585?w=900&h=500&fit=crop&auto=format",
      },
      {
        title: "Innovation Hub Interior",
        description: "Interior walkthrough of the startup incubator and collaborative maker labs within the main research building.",
        thumbnail: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&h=500&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "16",
    name: "Cat Linh – Ha Dong Metro",
    category: "Infrastructure",
    productType: "Capture Lumion",
    location: "Hanoi, Vietnam",
    year: 2023,
    client: "Hanoi MRT",
    description: "Visualisation of the 13-line urban metro network simulating multi-modal transit integration.",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=700&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=560&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=820&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&h=480&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=860&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=750&fit=crop&auto=format",
    ],
  },
];

// ── Filter Pill ────────────────────────────────────────────────────────────
function FilterPill({
  label, icon, active, activeColor, activeBg, onClick,
}: {
  label: string; icon?: React.ReactNode; active: boolean;
  activeColor: string; activeBg: string; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={active ? { borderColor: activeColor, color: activeColor, background: activeBg } : {}}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-all duration-150 whitespace-nowrap rounded-[2px] ${active ? "border-current" : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
        }`}
    >
      {icon}{label}
    </button>
  );
}

// ── Project Card ───────────────────────────────────────────────────────────
function ProjectCard({
  project, onEdit, onClick,
}: {
  project: Project; onEdit: (p: Project) => void; onClick: (p: Project) => void;
}) {
  const meta = CATEGORY_META[project.category];
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="group bg-card border border-border flex flex-col overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
      onClick={() => onClick(project)}
    >
      <div className="relative overflow-hidden h-48 bg-secondary">
        {!imgError ? (
          <img
            src={project.imageUrl}
            alt={project.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <ImageOff size={32} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute top-3 left-3">
          <span
            style={{ background: PRODUCT_COLORS[project.productType], color: PRODUCT_TEXT[project.productType], fontFamily: "'JetBrains Mono', monospace" }}
            className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase rounded-[2px] backdrop-blur-sm"
          >
            {project.productType}
          </span>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); onEdit(project); }}
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center bg-white/80 border border-black/10 text-foreground/60 hover:text-foreground hover:bg-white transition-all opacity-0 group-hover:opacity-100 rounded-[2px]"
        >
          <Edit2 size={12} />
        </button>
      </div>

      <div className="flex flex-col gap-2 p-4 flex-1">
        <div className="flex items-center gap-1.5">
          <span
            className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-[2px]"
            style={{ color: meta.color, background: meta.bg, fontFamily: "'JetBrains Mono', monospace" }}
          >
            {meta.icon}{project.category}
          </span>
        </div>
        <h3 className="text-sm font-semibold leading-snug text-foreground" style={{ fontFamily: "'Roboto Slab', serif" }}>
          {project.name}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{project.description}</p>
        <div className="mt-auto pt-3 flex items-center justify-between border-t border-border">
          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
            <MapPin size={10} />{project.location}
          </span>
          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
            <Calendar size={10} />{project.year}
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Free-form Photo Gallery (true masonry, varied image sizes) ────────────
// Each image keeps its own natural aspect ratio instead of being forced into
// a fixed grid cell — this is what makes the layout feel like a real gallery
// rather than a uniform tile grid. We use CSS multi-column masonry, which
// lays items out top-to-bottom-then-next-column based on their real height.
function PhotoGallery({ images, name }: { images: string[]; name: string }) {
  const [lightbox, setLightbox] = useState<{ src: string; index: number } | null>(null);

  const openLightbox = (src: string, index: number) => setLightbox({ src, index });
  const closeLightbox = () => setLightbox(null);
  const goTo = (index: number) => {
    const wrapped = (index + images.length) % images.length;
    setLightbox({ src: images[wrapped], index: wrapped });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goTo(lightbox.index + 1);
      if (e.key === "ArrowLeft") goTo(lightbox.index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <>
      <style>{`
        .vz-masonry { column-count: 3; column-gap: 8px; }
        @media (max-width: 1024px) { .vz-masonry { column-count: 2; } }
        @media (max-width: 639px) { .vz-masonry { column-count: 1; } }
      `}</style>
      <div className="vz-masonry">
        {images.map((src, i) => (
          <div
            key={i}
            className="overflow-hidden bg-secondary cursor-zoom-in rounded-[2px] mb-2 break-inside-avoid"
            onClick={() => openLightbox(src, i)}
          >
            <img
              src={src}
              alt={`${name} — view ${i + 1}`}
              loading="lazy"
              className="w-full h-auto block object-cover hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.88)" }}
          onClick={closeLightbox}
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); goTo(lightbox.index - 1); }}
            aria-label="Previous image"
          >
            <ChevronRight size={28} className="rotate-180" />
          </button>
          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); goTo(lightbox.index + 1); }}
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
          <img
            src={lightbox.src.replace(/w=\d+&h=\d+/, "w=1400&h=900")}
            alt="Enlarged view"
            className="max-w-full max-h-[90vh] object-contain rounded-[2px]"
            onClick={(e) => e.stopPropagation()}
          />
          <span
            className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/60 text-xs"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {lightbox.index + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}

// ── Video Gallery ──────────────────────────────────────────────────────────
function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const gridClass =
    videos.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : videos.length === 3
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1";
  return (
    <div className={`grid gap-6 ${gridClass}`}>
      {videos.map((v, i) => (
        <div key={i} className="bg-card border border-border overflow-hidden rounded-[2px]">
          <div className="relative overflow-hidden bg-secondary cursor-pointer group"
            style={{ aspectRatio: "16/9" }}>
            <img
              src={v.thumbnail}
              alt={v.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play size={22} className="text-foreground ml-1" fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <span className="text-[10px] text-white/80 bg-black/50 px-2 py-0.5 rounded-[2px] uppercase tracking-wider">
                Movie
              </span>
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-sm font-semibold text-foreground mb-2" style={{ fontFamily: "'Roboto Slab', serif" }}>
              {v.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{v.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Project Detail View ────────────────────────────────────────────────────
function ProjectDetail({
  project,
  allProjects,
  onBack,
  onEdit,
  onNavigate,
}: {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onEdit: (p: Project) => void;
  onNavigate: (p: Project) => void;
}) {
  const meta = CATEGORY_META[project.category];
  const isMovie = project.productType === "Movie";
  const hasGallery = !isMovie && project.images && project.images.length > 0;
  const hasVideos = isMovie && project.videos && project.videos.length > 0;

  const related = allProjects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [project.id]);

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-8">
      {/* breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        <button onClick={onBack} className="flex items-center gap-1.5 hover:text-foreground transition-colors">
          <ArrowLeft size={12} /> Library
        </button>
        <ChevronRight size={12} />
        <span className="px-1.5 py-0.5 rounded-[2px]" style={{ color: meta.color, background: meta.bg }}>
          {project.category}
        </span>
        <ChevronRight size={12} />
        <span className="text-foreground truncate max-w-xs">{project.name}</span>
      </div>

      {/* header row */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-[2px] font-medium" style={{ color: meta.color, background: meta.bg }}>
              {meta.icon} {project.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-[2px] font-medium" style={{ color: PRODUCT_TEXT[project.productType], background: PRODUCT_COLORS[project.productType] }}>
              <Tag size={11} /> {project.productType}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight" style={{ fontFamily: "'Roboto Slab', serif" }}>
            {project.name}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{project.description}</p>
        </div>
        <button
          onClick={() => onEdit(project)}
          className="flex items-center gap-1.5 px-3 py-2 border border-border text-foreground text-xs font-medium hover:bg-secondary transition-all rounded-[2px] shrink-0"
        >
          <Edit2 size={12} /> Edit
        </button>
      </div>

      {/* meta bar */}
      <div className="flex flex-wrap gap-6 p-4 bg-secondary border border-border rounded-[2px] mb-8">
        {[
          { icon: <User size={12} />, label: "Client", value: project.client },
          { icon: <MapPin size={12} />, label: "Location", value: project.location },
          { icon: <Calendar size={12} />, label: "Year", value: String(project.year) },
        ].map(({ icon, label, value }) => (
          <div key={label} className="flex flex-col gap-0.5">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider flex items-center gap-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {icon} {label}
            </span>
            <span className="text-sm text-foreground font-medium">{value}</span>
          </div>
        ))}
      </div>

      {/* main media content */}
      {hasGallery && (
        <div className="mb-10">
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Image Gallery — {project.images!.length} renders
          </h2>
          <PhotoGallery images={project.images!} name={project.name} />
        </div>
      )}

      {hasVideos && (
        <div className="mb-10">
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Videos — {project.videos!.length} films
          </h2>
          <VideoGallery videos={project.videos!} />
        </div>
      )}

      {/* related projects */}
      {related.length > 0 && (
        <div className="mt-10 pt-8 border-t border-border">
          <h2 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "'Roboto Slab', serif" }}>
            Related — {project.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rp) => {
              const rm = CATEGORY_META[rp.category];
              return (
                <button
                  key={rp.id}
                  onClick={() => onNavigate(rp)}
                  className="group text-left bg-card border border-border overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all rounded-[2px]"
                >
                  <div className="h-32 bg-secondary overflow-hidden">
                    <img src={rp.imageUrl} alt={rp.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-3">
                    <span className="flex items-center gap-1 text-[10px] mb-1" style={{ color: rm.color, fontFamily: "'JetBrains Mono', monospace" }}>
                      {rm.icon}{rp.category}
                    </span>
                    <p className="text-xs font-semibold text-foreground leading-snug line-clamp-2" style={{ fontFamily: "'Roboto Slab', serif" }}>
                      {rp.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Edit Modal ─────────────────────────────────────────────────────────────
function EditModal({
  project, onClose, onSave,
}: {
  project: Project; onClose: () => void; onSave: (p: Project) => void;
}) {
  const [draft, setDraft] = useState<Project>({ ...project });
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const field = (label: string, key: keyof Project, type: "text" | "number" | "textarea" = "text") => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          rows={3}
          value={draft[key] as string}
          onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
          className="bg-secondary border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary resize-none rounded-[2px]"
        />
      ) : (
        <input
          type={type}
          value={draft[key] as string | number}
          onChange={(e) => setDraft({ ...draft, [key]: type === "number" ? Number(e.target.value) : e.target.value })}
          className="bg-secondary border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary rounded-[2px]"
        />
      )}
    </div>
  );

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.4)" }}
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className="bg-popover border border-border w-full max-w-lg max-h-[90vh] overflow-y-auto flex flex-col shadow-xl rounded-[2px]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <span className="text-sm font-semibold text-foreground" style={{ fontFamily: "'Roboto Slab', serif" }}>
            Edit Project
          </span>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={16} />
          </button>
        </div>
        <div className="flex flex-col gap-4 p-5">
          {field("Project Name", "name")}
          {field("Client", "client")}
          {field("Location", "location")}
          {field("Year", "year", "number")}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Category</label>
            <select
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value as Category })}
              className="bg-secondary border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary rounded-[2px]"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Product Type</label>
            <select
              value={draft.productType}
              onChange={(e) => setDraft({ ...draft, productType: e.target.value as ProductType })}
              className="bg-secondary border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary rounded-[2px]"
            >
              {PRODUCT_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          {field("Image URL", "imageUrl")}
          {field("Description", "description", "textarea")}
        </div>
        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm border border-border text-muted-foreground hover:text-foreground transition-all rounded-[2px]">
            Cancel
          </button>
          <button
            onClick={() => { onSave(draft); onClose(); }}
            style={{ background: "#0b5cff", color: "#fff" }}
            className="px-4 py-2 text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity rounded-[2px]"
          >
            <Save size={13} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Statistics ─────────────────────────────────────────────────────────────
const CHART_TOOLTIP_STYLE = {
  backgroundColor: "#fff",
  border: "1px solid rgba(0,0,0,0.09)",
  borderRadius: 2,
  color: "#1a1914",
  fontSize: 12,
};

function StatCard({ label, value, sub }: { label: string; value: number | string; sub?: string }) {
  return (
    <div className="bg-card border border-border p-5 flex flex-col gap-1 rounded-[2px]">
      <span className="text-xs text-muted-foreground uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
      <span className="text-3xl font-bold text-foreground" style={{ fontFamily: "'Roboto Slab', serif" }}>{value}</span>
      {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
    </div>
  );
}

function Statistics({ projects }: { projects: Project[] }) {
  const byCategory = useMemo(() =>
    CATEGORIES.map((c) => ({ name: c, count: projects.filter((p) => p.category === c).length, color: CATEGORY_META[c].color })),
    [projects]);

  const byProduct = useMemo(() =>
    PRODUCT_TYPES.map((pt) => ({ name: pt, value: projects.filter((p) => p.productType === pt).length, color: PRODUCT_TEXT[pt] })),
    [projects]);

  const byYear = useMemo(() => {
    const map: Record<number, number> = {};
    projects.forEach((p) => { map[p.year] = (map[p.year] || 0) + 1; });
    return Object.entries(map).sort((a, b) => Number(a[0]) - Number(b[0])).map(([year, count]) => ({ year, count }));
  }, [projects]);

  const mostUsedProduct = byProduct.reduce((a, b) => (a.value >= b.value ? a : b));
  const mostUsedCategory = byCategory.reduce((a, b) => (a.count >= b.count ? a : b));

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Total Projects" value={projects.length} sub="across all categories" />
        <StatCard label="Categories" value={CATEGORIES.length} sub="project types" />
        <StatCard label="Top Category" value={mostUsedCategory.count} sub={mostUsedCategory.name} />
        <StatCard label="Top Product" value={mostUsedProduct.value} sub={mostUsedProduct.name} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border p-5 rounded-[2px]">
          <h3 className="text-sm font-semibold text-foreground mb-5" style={{ fontFamily: "'Roboto Slab', serif" }}>Projects by Category</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byCategory} barSize={18}>
              <XAxis dataKey="name" tick={{ fill: "#7a7868", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }} axisLine={false} tickLine={false} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fill: "#7a7868", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
              <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                {byCategory.map((e) => <Cell key={e.name} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border p-5 rounded-[2px]">
          <h3 className="text-sm font-semibold text-foreground mb-5" style={{ fontFamily: "'Roboto Slab', serif" }}>Projects by Product Type</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={byProduct} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={44} paddingAngle={3}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {byProduct.map((e) => <Cell key={e.name} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#7a7868" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border p-5 rounded-[2px] lg:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-5" style={{ fontFamily: "'Roboto Slab', serif" }}>Projects by Year</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={byYear} barSize={40}>
              <XAxis dataKey="year" tick={{ fill: "#7a7868", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a7868", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
              <Bar dataKey="count" fill="#0b5cff" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border rounded-[2px] overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: "'Roboto Slab', serif" }}>Breakdown: Category × Product</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-5 py-3 text-muted-foreground font-medium">Category</th>
                {PRODUCT_TYPES.map((pt) => (
                  <th key={pt} className="text-center px-4 py-3 font-medium" style={{ color: PRODUCT_TEXT[pt] }}>{pt}</th>
                ))}
                <th className="text-center px-4 py-3 text-muted-foreground font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((cat, i) => {
                const row = PRODUCT_TYPES.map((pt) => projects.filter((p) => p.category === cat && p.productType === pt).length);
                const total = row.reduce((a, b) => a + b, 0);
                return (
                  <tr key={cat} className={`border-b border-border ${i % 2 ? "bg-secondary/30" : ""}`}>
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-2" style={{ color: CATEGORY_META[cat].color }}>
                        {CATEGORY_META[cat].icon}{cat}
                      </span>
                    </td>
                    {row.map((v, j) => (
                      <td key={j} className="text-center px-4 py-3 text-muted-foreground">
                        {v > 0 ? <span className="text-foreground font-medium">{v}</span> : "—"}
                      </td>
                    ))}
                    <td className="text-center px-4 py-3 font-semibold" style={{ color: "#0b5cff" }}>{total || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [activeProduct, setActiveProduct] = useState<ProductType | "All">("All");
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const [tab, setTab] = useState<Tab>("Library");
  const [activeYear, setActiveYear] = useState<number | "All">("All");
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;
        const pastThreshold = currentY > 80;
        if (Math.abs(delta) > 6) {
          setHeaderHidden(delta > 0 && pastThreshold);
          lastScrollY.current = currentY;
        }
        tickingRef.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const allYears = useMemo(() =>
    [...new Set(projects.map((p) => p.year))].sort((a, b) => b - a),
    [projects]);

  const filtered = useMemo(() =>
    projects.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch = p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
      return matchSearch
        && (activeCategory === "All" || p.category === activeCategory)
        && (activeProduct === "All" || p.productType === activeProduct)
        && (activeYear === "All" || p.year === activeYear);
    }),
    [projects, search, activeCategory, activeProduct, activeYear]);

  const hasFilter = activeCategory !== "All" || activeProduct !== "All" || activeYear !== "All" || search !== "";

  const handleSave = (updated: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    if (detailProject?.id === updated.id) setDetailProject(updated);
  };

  const handleOpenDetail = (p: Project) => { setDetailProject(p); };
  const handleBack = () => setDetailProject(null);

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif", paddingTop: "56px" }}>

      {/* ── Nav ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/30 transition-all duration-300 ease-out overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(16px) saturate(180%)",
          WebkitBackdropFilter: "blur(16px) saturate(180%)",
          maxHeight: headerHidden ? "0px" : "56px",
          opacity: headerHidden ? 0 : 1,
          borderBottomWidth: headerHidden ? 0 : "1px",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center gap-6">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 flex items-center justify-center text-xs font-bold rounded-[2px]"
              style={{ background: "#0b5cff", color: "#fff", fontFamily: "'Roboto Slab', serif" }}>
              VZ
            </div>
            <span className="text-sm font-semibold tracking-wide" style={{ fontFamily: "'Roboto Slab', serif" }}>
              Vacs Việt Nam<span className="ml-2 text-muted-foreground font-normal text-xs">Visual Projects</span>
            </span>
          </div>

          {tab === "Library" && !detailProject && (
            <div className="flex-1 max-w-md relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects, clients, locations…"
                className="w-full bg-secondary border border-border text-foreground text-sm pl-9 pr-4 py-2 focus:outline-none focus:border-primary placeholder:text-muted-foreground rounded-[2px]"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X size={12} />
                </button>
              )}
            </div>
          )}

          <div className="ml-auto flex items-center gap-1">
            {(["Library", "Statistics"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setDetailProject(null); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-all rounded-[2px] ${tab === t ? "font-semibold text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                style={tab === t ? { background: "#0b5cff" } : {}}
              >
                {t === "Library" ? <BookOpen size={12} /> : <BarChart2 size={12} />}
                {t}
              </button>
            ))}
          </div>
        </div>
      </header>
      {/* ── Filters (Library list only) ── */}
      {tab === "Library" && !detailProject && (
        <div
          className="sticky z-40 transition-[top,box-shadow] duration-300"
          style={{
            top: headerHidden ? "0px" : "56px",
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(16px) saturate(180%)",
            WebkitBackdropFilter: "blur(16px) saturate(180%)",
            borderBottom: headerHidden ? "1px solid rgba(0,0,0,0.15)" : "1px solid rgba(255,255,255,0.3)",
            boxShadow: headerHidden ? "0 4px 24px rgba(11,92,255,0.12)" : "none",
          }}
        >
          <div className="max-w-screen-xl mx-auto px-6 py-3 flex flex-col gap-2">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest shrink-0 w-16" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Category</span>
              <FilterPill label="All" active={activeCategory === "All"} activeColor="#0b5cff" activeBg="rgba(11,92,255,0.1)" onClick={() => setActiveCategory("All")} />
              {CATEGORIES.map((c) => (
                <FilterPill key={c} label={c} icon={CATEGORY_META[c].icon} active={activeCategory === c}
                  activeColor={CATEGORY_META[c].color} activeBg={CATEGORY_META[c].bg}
                  onClick={() => setActiveCategory(activeCategory === c ? "All" : c)} />
              ))}
            </div>
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest shrink-0 w-16" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Product</span>
              <FilterPill label="All" active={activeProduct === "All"} activeColor="#0b5cff" activeBg="rgba(11,92,255,0.1)" onClick={() => setActiveProduct("All")} />
              {PRODUCT_TYPES.map((pt) => (
                <FilterPill key={pt} label={pt} active={activeProduct === pt}
                  activeColor={PRODUCT_TEXT[pt]} activeBg={PRODUCT_COLORS[pt]}
                  onClick={() => setActiveProduct(activeProduct === pt ? "All" : pt)} />
              ))}
            </div>
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest shrink-0 w-16" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Year</span>
              <FilterPill label="All" active={activeYear === "All"} activeColor="#0b5cff" activeBg="rgba(11,92,255,0.1)" onClick={() => setActiveYear("All")} />
              {allYears.map((yr) => (
                <FilterPill key={yr} label={String(yr)} active={activeYear === yr}
                  activeColor="#0b5cff" activeBg="rgba(11,92,255,0.1)"
                  onClick={() => setActiveYear(activeYear === yr ? "All" : yr)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Main ── */}
      <main className="max-w-screen-xl mx-auto">
        {tab === "Library" && !detailProject && (
          <div className="px-6 py-8">
            {hasFilter && (
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <span className="text-xs text-muted-foreground">
                  Filtering:
                  <span className="ml-1.5 font-semibold text-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{filtered.length}</span>
                  <span className="text-muted-foreground"> / {projects.length} projects</span>
                </span>
                <div className="w-px h-4 bg-border" />
                {search && (
                  <span className="flex items-center gap-1 text-xs px-2 py-1 bg-secondary border border-border rounded-[2px]">
                    "{search}" <button onClick={() => setSearch("")} className="text-muted-foreground hover:text-foreground ml-1"><X size={10} /></button>
                  </span>
                )}
                {activeCategory !== "All" && (
                  <span className="flex items-center gap-1 text-xs px-2 py-1 border rounded-[2px]"
                    style={{ borderColor: CATEGORY_META[activeCategory].color, color: CATEGORY_META[activeCategory].color, background: CATEGORY_META[activeCategory].bg }}>
                    {CATEGORY_META[activeCategory].icon}{activeCategory}
                    <button onClick={() => setActiveCategory("All")} className="ml-1 opacity-70 hover:opacity-100"><X size={10} /></button>
                  </span>
                )}
                {activeProduct !== "All" && (
                  <span className="flex items-center gap-1 text-xs px-2 py-1 border rounded-[2px]"
                    style={{ borderColor: PRODUCT_TEXT[activeProduct], color: PRODUCT_TEXT[activeProduct], background: PRODUCT_COLORS[activeProduct] }}>
                    {activeProduct}
                    <button onClick={() => setActiveProduct("All")} className="ml-1 opacity-70 hover:opacity-100"><X size={10} /></button>
                  </span>
                )}
                {activeYear !== "All" && (
                  <span className="flex items-center gap-1 text-xs px-2 py-1 border rounded-[2px]"
                    style={{ borderColor: "#0b5cff", color: "#0b5cff", background: "rgba(11,92,255,0.1)" }}>
                    {activeYear}
                    <button onClick={() => setActiveYear("All")} className="ml-1 opacity-70 hover:opacity-100"><X size={10} /></button>
                  </span>
                )}
                <button onClick={() => { setSearch(""); setActiveCategory("All"); setActiveProduct("All"); setActiveYear("All"); }} className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2">
                  Clear all
                </button>
              </div>
            )}

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((p) => (
                  <ProjectCard key={p.id} project={p} onEdit={setEditingProject} onClick={handleOpenDetail} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 gap-3">
                <Search size={32} className="text-muted-foreground" />
                <p className="text-muted-foreground text-sm">No projects match your filters.</p>
                <button onClick={() => { setSearch(""); setActiveCategory("All"); setActiveProduct("All"); }} className="text-xs text-primary hover:opacity-80 underline underline-offset-2">
                  Clear filters
                </button>
              </div>
            )}
          </div>
        )}

        {tab === "Library" && detailProject && (
          <ProjectDetail
            project={detailProject}
            allProjects={projects}
            onBack={handleBack}
            onEdit={setEditingProject}
            onNavigate={setDetailProject}
          />
        )}

        {tab === "Statistics" && (
          <div className="px-6 py-8">
            <Statistics projects={projects} />
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border mt-12">
        <div className="max-w-screen-xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-muted-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <span>vacsVN © {new Date().getFullYear()}</span>
          <div className="flex items-center gap-4">
            {PRODUCT_TYPES.map((pt) => (
              <span key={pt} style={{ color: PRODUCT_TEXT[pt] }}>{pt}</span>
            ))}
          </div>
        </div>
      </footer>

      {editingProject && (
        <EditModal project={editingProject} onClose={() => setEditingProject(null)} onSave={handleSave} />
      )}
    </div>
  );
}
