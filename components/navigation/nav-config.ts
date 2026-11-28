export type MegaMenuId = "projects" | "about" | "resources";

export type NavIconName =
  | "layers"
  | "sparkles"
  | "rocket"
  | "file-text"
  | "network"
  | "code-2"
  | "user"
  | "compass"
  | "briefcase"
  | "graduation-cap"
  | "cpu"
  | "file-check"
  | "book-open"
  | "terminal"
  | "award"
  | "github"
  | "linkedin"
  | "instagram"
  | "mail";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  icon: NavIconName;
  external?: boolean;
}

export interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

export interface FeaturedProjectData {
  kind: "project";
  badge: string;
  name: string;
  description: string;
  techStack: string[];
  liveDemoUrl?: string;
  detailsHref: string;
  thumbnailAlt: string;
}

export interface FeaturedProfileData {
  kind: "profile";
  badge: string;
  name: string;
  positioning: string;
  intro: string;
  imageSrc: string;
  linkedinUrl: string;
  resumeHref: string;
}

export interface FeaturedResourceData {
  kind: "resource";
  badge: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  ctaLabel: string;
}

export type FeaturedPanelData =
  | FeaturedProjectData
  | FeaturedProfileData
  | FeaturedResourceData;

export interface MegaMenuConfig {
  id: MegaMenuId;
  label: string;
  groups: NavGroup[];
  featured: FeaturedPanelData;
}

export interface PrimaryNavItem {
  id: string;
  label: string;
  href?: string;
  menuId?: MegaMenuId;
}

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "projects", label: "Projects", menuId: "projects" },
  { id: "about", label: "About", menuId: "about" },
  { id: "resources", label: "Resources", menuId: "resources" },
  { id: "lab", label: "Lab", href: "/lab" },
];

export const CTA_LINK = {
  label: "Let's Talk",
  href: "/#connect",
} as const;

export const SOCIAL_LINKS: NavLinkItem[] = [
  {
    label: "GitHub",
    href: "https://github.com/PrabhakaranVijay",
    icon: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prabhakaran-vijay",
    icon: "linkedin",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/prabhakaran_vijay",
    icon: "instagram",
    external: true,
  },
  {
    label: "Email",
    href: "/#connect",
    icon: "mail",
  },
];

export const MEGA_MENUS: Record<MegaMenuId, MegaMenuConfig> = {
  projects: {
    id: "projects",
    label: "Projects",
    groups: [
      {
        heading: "Explore",
        items: [
          {
            label: "All Projects",
            href: "/projects",
            description: "Complete index of AI systems, apps, and tools.",
            icon: "layers",
          },
          {
            label: "Featured Projects",
            href: "/projects/featured",
            description: "Selected production-grade builds and highlights.",
            icon: "sparkles",
          },
          {
            label: "Live Products",
            href: "/projects/live",
            description: "Deployed applications and interactive demos.",
            icon: "rocket",
          },
        ],
      },
      {
        heading: "Engineering",
        items: [
          {
            label: "Case Studies",
            href: "/projects/case-studies",
            description: "Problem statements, trade-offs, and outcomes.",
            icon: "file-text",
          },
          {
            label: "Architecture",
            href: "/projects/architecture",
            description: "RAG pipelines, agent workflows, and infra diagrams.",
            icon: "network",
          },
          {
            label: "Open Source",
            href: "/projects/open-source",
            description: "Public repositories, utilities, and experiments.",
            icon: "code-2",
          },
        ],
      },
    ],
    featured: {
      kind: "project",
      badge: "FEATURED PROJECT",
      name: "VectorLab",
      description:
        "Interactive vector retrieval & RAG evaluation workbench for benchmarking chunking, embeddings, and reranking pipelines.",
      techStack: ["Python", "FastAPI", "Qdrant", "Next.js", "TypeScript"],
      liveDemoUrl: "/projects/live",
      detailsHref: "/projects/featured",
      thumbnailAlt: "VectorLab retrieval pipeline preview",
    },
  },
  about: {
    id: "about",
    label: "About",
    groups: [
      {
        heading: "Profile",
        items: [
          {
            label: "About Me",
            href: "/about",
            description: "Background, engineering philosophy, and focus areas.",
            icon: "user",
          },
          {
            label: "My Journey",
            href: "/journey",
            description: "Timeline of milestones, projects, and growth.",
            icon: "compass",
          },
          {
            label: "Experience",
            href: "/about#experience",
            description: "Roles, leadership, and hands-on system building.",
            icon: "briefcase",
          },
        ],
      },
      {
        heading: "Background",
        items: [
          {
            label: "Education",
            href: "/about#education",
            description: "B.Tech CSE (AI/ML) at Alliance University.",
            icon: "graduation-cap",
          },
          {
            label: "Technology Stack",
            href: "/#stack",
            description: "AI/ML, backend APIs, cloud, and frontend tools.",
            icon: "cpu",
          },
          {
            label: "Resume",
            href: "/about#resume",
            description: "Concise overview of skills, work, and credentials.",
            icon: "file-check",
          },
        ],
      },
    ],
    featured: {
      kind: "profile",
      badge: "ENGINEER PROFILE",
      name: "Prabhakaran Vijay",
      positioning: "AI/ML Engineer · Full Stack Developer",
      intro:
        "Building production AI systems, RAG pipelines, and developer infrastructure from Bangalore, India.",
      imageSrc: "/me1.png",
      linkedinUrl: "https://www.linkedin.com/in/prabhakaran-vijay",
      resumeHref: "/about#resume",
    },
  },
  resources: {
    id: "resources",
    label: "Resources",
    groups: [
      {
        heading: "Knowledge",
        items: [
          {
            label: "Blogs",
            href: "/blogs",
            description: "Deep dives on AI engineering and system design.",
            icon: "book-open",
          },
          {
            label: "Technical Notes",
            href: "/blogs/notes",
            description: "Short field notes, benchmarks, and architecture memos.",
            icon: "terminal",
          },
        ],
      },
      {
        heading: "Credentials",
        items: [
          {
            label: "Certifications",
            href: "/certifications",
            description: "Verified cloud, AI, and engineering credentials.",
            icon: "award",
          },
          {
            label: "Resume",
            href: "/about#resume",
            description: "Downloadable summary and experience overview.",
            icon: "file-check",
          },
        ],
      },
      {
        heading: "Find Me Online",
        items: SOCIAL_LINKS,
      },
    ],
    featured: {
      kind: "resource",
      badge: "FEATURED RESOURCE",
      title: "Designing Hybrid Retrieval Pipelines",
      description:
        "Architectural notes on combining dense embeddings, BM25 sparse search, and cross-encoder reranking for low-latency RAG.",
      tags: ["RAG", "Retrieval", "Architecture"],
      href: "/blogs/notes",
      ctaLabel: "Read Technical Notes",
    },
  },
};
