import { CREATIVE_CATEGORIES } from "./categories";
import { uxProjectsList } from "../uxProjects";

export interface SearchEntry {
  id: string;
  title: string;
  category: "product" | "creative_category" | "artwork" | "motion" | "lab" | "action";
  categoryBadge: string;
  description: string;
  keywords: string[];
  actionType: "open_case_study" | "open_category_gallery" | "scroll_to_section" | "open_link" | "external_action";
  target: string;
  icon?: string;
  extraMeta?: string;
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // 1. Product Design Case Studies
  uxProjectsList.forEach((p) => {
    const tools = p.caseStudy?.tools || [];
    entries.push({
      id: `prod-${p.id}`,
      title: p.title,
      category: "product",
      categoryBadge: "Product Case Study",
      description: p.summary || p.subtitle || "Comprehensive UX/UI Case Study",
      keywords: [
        p.title.toLowerCase(),
        p.id.toLowerCase(),
        "product",
        "ux",
        "ui",
        "case study",
        ...tools.map((t: string) => t.toLowerCase()),
        ...(p.tags || []).map((t: string) => t.toLowerCase()),
      ],
      actionType: "open_case_study",
      target: p.id,
      extraMeta: p.statsBadge || p.caseStudy?.duration || "Case Study",
    });
  });

  // 2. Creative Categories
  CREATIVE_CATEGORIES.forEach((cat) => {
    entries.push({
      id: `cat-${cat.id}`,
      title: `${cat.title} Collection`,
      category: "creative_category",
      categoryBadge: `${cat.items.length} Artworks`,
      description: cat.subtitle,
      keywords: [
        cat.title.toLowerCase(),
        cat.id.toLowerCase(),
        cat.discipline.toLowerCase(),
        ...cat.tags.map((t) => t.toLowerCase()),
        "gallery",
        "creative work",
        "graphics",
      ],
      actionType: "open_category_gallery",
      target: cat.id,
      extraMeta: cat.discipline,
    });
  });

  // 3. Individual Artworks
  CREATIVE_CATEGORIES.forEach((cat) => {
    cat.items.forEach((item) => {
      entries.push({
        id: `art-${item.id}`,
        title: item.title,
        category: "artwork",
        categoryBadge: item.categoryLabel,
        description: item.description,
        keywords: [
          item.title.toLowerCase(),
          item.id.toLowerCase(),
          cat.title.toLowerCase(),
          ...(item.tools || []).map((t) => t.toLowerCase()),
          ...(item.tags || []).map((t) => t.toLowerCase()),
          "artwork",
          "photoshop",
          "high res",
        ],
        actionType: "open_category_gallery",
        target: `${cat.id}:${item.id}`,
        extraMeta: item.year,
      });
    });
  });

  // 4. Motion / Video Projects
  const motionItems = [
    { id: "portfolio-showreel", title: "Portfolio Showreel 4K", desc: "Flagship master showreel with speed ramping and Rec.709 grading", tools: "Premiere, After Effects, DaVinci" },
    { id: "brand-showreel", title: "PRASOLAR Brand Commercial 4K", desc: "Futuristic clean energy & electric mobility commercial with 3D VFX motion tracking", tools: "Premiere Pro, After Effects, 3D Tracking" },
    { id: "travel-showreel", title: "Travel Showreel 4K", desc: "Atmospheric cinematic travel film with speed ramping and drone stabilization", tools: "Premiere, DaVinci Resolve" },
    { id: "witch-trailer", title: "Witch — 4K Dark Fantasy Movie Trailer", desc: "Cinematic dark fantasy trailer with suspense rhythm cuts, VFX compositing, and spatial audio", tools: "Premiere Pro, After Effects, VFX Compositing" },
    { id: "avatar-trailer", title: "Avatar: Rise of the Dragon — 4K Movie Trailer", desc: "Sci-fi fantasy movie trailer mashup with 3D CGI compositing, volumetric Pandora atmosphere, and Hollywood sound design", tools: "Premiere Pro, After Effects, VFX Compositing, DaVinci" },
    { id: "vfx-showreel", title: "VFX & CGI Showreel 4K", desc: "Visual effects breakdown, 3D camera tracking, green screen keying, and digital matte composites", tools: "After Effects, Photoshop, CGI Tracking" },
    { id: "video-showreel", title: "Commercial Video Editing Showreel", desc: "High-energy commercial advertisement compilation with 140 BPM kinetic cuts", tools: "Premiere Pro, After Effects, Soundly" },
    { id: "graphics-showreel", title: "Motion Graphics & Brand Showreel", desc: "Multi-disciplinary graphic design and branding showreel with vector icon animation", tools: "Illustrator, Photoshop, After Effects" },
    { id: "veronixx-app-walkthrough", title: "Veronixx Storefront & POS // Full System Walkthrough", desc: "Complete live app and offline POS engine walkthrough", tools: "Next.js, Tailwind, ESC/POS" },
    { id: "veronixx-grand-opening", title: "Veronixx Grand Opening // Commercial Launch Video", desc: "Dynamic promotional launch commercial celebrating the retail store and digital platform", tools: "Premiere Pro, After Effects, Color Grading" },
  ];
  motionItems.forEach((m) => {
    entries.push({
      id: `motion-${m.id}`,
      title: m.title,
      category: "motion",
      categoryBadge: "Motion & Film",
      description: m.desc,
      keywords: [m.title.toLowerCase(), "video", "motion", "film", "premiere", "after effects", "showreel", "brand", "prasolar", m.tools.toLowerCase()],
      actionType: "open_link",
      target: "/motion",
      extraMeta: "Motion Project",
    });
  });

  // 5. Labs & Key Sections
  const labSections = [
    { id: "sec-ux-work", title: "All 11 UI/UX Case Studies", target: "/ux", desc: "DeepAstro, TradeX, SecureX, FutureMind, Veronixx & more" },
    { id: "sec-deepastro", title: "DeepAstro AI Life Intelligence", target: "/ux?project=deepastro", desc: "Astrological intelligence platform case study" },
    { id: "sec-movie-posters", title: "Movie Posters & Theatrical Keyart", target: "/gallery/posters", desc: "Original cinematic one-sheets, billing blocks & festival keyart" },
    { id: "sec-photo-manipulation", title: "Photo Manipulation & Surreal Matte Art", target: "/gallery/manipulation", desc: "16-bit compositing, volumetric passes & fine-art painting" },
    { id: "sec-social-media", title: "Social Media & Performance Campaigns", target: "/gallery/social", desc: "High-CTR 9-grid narratives, YouTube master thumbnails & ads" },
    { id: "sec-brand-identity", title: "Brand Identity & Vector Systems", target: "/gallery/branding", desc: "Corporate identity manuals, logos, stationery & vector glyphs" },
    { id: "sec-all-galleries", title: "All 13 Creative Exhibition Rooms", target: "/gallery", desc: "Complete curated gallery index across all graphic disciplines" },
    { id: "sec-skills", title: "Skill Universe & Interactive Constellation", target: "/about#skills", desc: "Interactive node network of technical competencies & tools" },
    { id: "sec-process", title: "UX Design Process & Heuristic Framework", target: "/ux#process", desc: "Nielsen Norman heuristics, design tokens & design sprints" },
    { id: "sec-before-after", title: "Interface Transformation (Before / After)", target: "/ux#before-after", desc: "Interactive comparison sliders from wireframe to final UI" },
    { id: "sec-figma-lab", title: "Figma Lab & Design Systems", target: "/ux#figma-lab", desc: "Interactive wireframes, token hierarchy and prototypes" },
    { id: "sec-evolution", title: "Design Evolution (2020 → 2026)", target: "/experiments#evolution", desc: "Chronological journey from visual craft to systemic product design" },
    { id: "sec-canva-deck", title: "Canva Executive Deck (26 Slides)", target: "/experiments#presentation-deck", desc: "Full slide presentation viewer" },
    { id: "sec-client-websites", title: "Client Web Flagships (Veronixx)", target: "/experiments#websites", desc: "Real-world production clients & retail systems" },
    { id: "sec-certifications", title: "Certification Vault", target: "/about#certifications", desc: "Verified credentials from Google, IBM, interaction design" },
    { id: "sec-my-journey", title: "My Journey — Illustrated Career Autobiography", target: "/journey", desc: "6-chapter illustrated story, education archive, certifications & roadmap" },
    { id: "sec-about", title: "About & Career Evolution", target: "/about", desc: "Multidisciplinary career path, philosophy, and background" },
    { id: "sec-recruiter", title: "Recruiter Hiring Cockpit & Dossier", target: "/recruiter", desc: "Fast-track candidate dossier, JD matcher & verified credentials" },
    { id: "sec-process-explorer", title: "Creative Process Explorer (8 Stages)", target: "/ux#process-explorer", desc: "Challenge through Verified Outcomes interactive board explorer" },
    { id: "sec-contact", title: "Contact & Collaboration", target: "/#contact", desc: "Direct messaging, email, and project inquiries" },
  ];
  labSections.forEach((s) => {
    entries.push({
      id: s.id,
      title: s.title,
      category: "lab",
      categoryBadge: "Portfolio Section",
      description: s.desc,
      keywords: [s.title.toLowerCase(), s.target, "section", "overview"],
      actionType: "open_link",
      target: s.target,
    });
  });

  // 6. Quick Actions
  entries.push({
    id: "action-resume",
    title: "Download Official Resume (PDF)",
    category: "action",
    categoryBadge: "Quick Action",
    description: "Open and download the latest verified curriculum vitae",
    keywords: ["resume", "cv", "download", "pdf", "bio", "experience"],
    actionType: "open_link",
    target: "/resume.pdf",
  });

  entries.push({
    id: "action-photoshop-vault",
    title: "Photoshop & Graphic Masterworks (68 Works)",
    category: "action",
    categoryBadge: "Archive Vault",
    description: "Explore the dedicated full-screen 68-artwork production vault",
    keywords: ["photoshop", "vault", "gallery", "68", "graphics", "flyer", "poster"],
    actionType: "open_link",
    target: "/photoshop",
  });

  entries.push({
    id: "action-lookbook",
    title: "Download Curated Visual Lookbook PDF",
    category: "action",
    categoryBadge: "Portfolio PDF",
    description: "43MB comprehensive visual lookbook of commercial brand and graphic work",
    keywords: ["lookbook", "pdf", "download", "portfolio", "deck"],
    actionType: "open_link",
    target: "/evolution/prashant-portfolio-2024.pdf",
  });

  entries.push({
    id: "action-contact-email",
    title: "Email Prashant Directly (psisodhiya01@gmail.com)",
    category: "action",
    categoryBadge: "Quick Action",
    description: "Launch your default email client to initiate project discussion",
    keywords: ["email", "mail", "contact", "hire", "message", "write"],
    actionType: "open_link",
    target: "mailto:psisodhiya01@gmail.com",
  });

  return entries;
}
