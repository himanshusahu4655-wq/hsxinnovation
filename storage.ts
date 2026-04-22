import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readJson<T>(filename: string, fallback: T): Promise<T> {
  try {
    await ensureDir();
    const p = path.join(DATA_DIR, filename);
    const data = await fs.readFile(p, "utf-8");
    return JSON.parse(data) as T;
  } catch {
    return fallback;
  }
}

export async function writeJson<T>(filename: string, value: T): Promise<void> {
  await ensureDir();
  const p = path.join(DATA_DIR, filename);
  await fs.writeFile(p, JSON.stringify(value, null, 2), "utf-8");
}

export type SiteContent = {
  contact: {
    email: string;
    whatsapp: string;
    instagram: string;
    instagramUrl: string;
    whatsappUrl: string;
  };
  stats: Array<{ label: string; value: number; suffix?: string }>;
  testimonials: Array<{ name: string; role: string; quote: string; initial: string }>;
  updates: Array<{ tag: string; date: string; title: string; body: string }>;
  blog: Array<{ date: string; title: string; excerpt: string }>;
  faq: Array<{ q: string; a: string }>;
};

export const DEFAULT_CONTENT: SiteContent = {
  contact: {
    email: "hsxinnovations@gmail.com",
    whatsapp: "+91 99426 53362",
    whatsappUrl: "https://wa.me/919942653362",
    instagram: "@blur.himy18",
    instagramUrl: "https://instagram.com/blur.himy18",
  },
  stats: [
    { label: "Projects Built", value: 15 },
    { label: "Hours Coded", value: 500, suffix: "+" },
    { label: "Happy Clients", value: 3 },
    { label: "Dedication", value: 100, suffix: "%" },
  ],
  testimonials: [
    {
      name: "Kris Gopalakrishnan",
      role: "Web Dev Mentor",
      initial: "K",
      quote:
        "Himanshu has shown remarkable skill for his age. The hostel booking site he built was clean, responsive and worked flawlessly. Excited to see where he goes from here.",
    },
    {
      name: "Vijay Shekhar Sharma",
      role: "Mentor",
      initial: "V",
      quote:
        "His tireless effort and the drive to ship real projects at this age is genuinely inspiring. He delivers more than what's expected — every single time.",
    },
    {
      name: "Deepinder Goyal",
      role: "Mentor",
      initial: "D",
      quote:
        "Starting a dev agency in Class 10 takes serious guts. The work HSXINNOVATIONS is putting out is honest, polished and built with care.",
    },
  ],
  updates: [
    {
      tag: "Announcement",
      date: "Apr 22, 2026",
      title: "Now accepting freelance projects",
      body:
        "Officially open for client work — landing pages, business sites and full-stack apps. Reach out via the Hire Me section.",
    },
    {
      tag: "Milestone",
      date: "Feb 07, 2026",
      title: "Received Outstanding Achievement certificate",
      body:
        "Recognised by Vijay Shekhar Sharma for inspirational drive and exceeding expectations on every project.",
    },
    {
      tag: "Launch",
      date: "Dec 12, 2025",
      title: "HSXINNOVATIONS officially launched",
      body:
        "My dev agency is live and taking on real client projects. Building modern websites with care and attention to detail.",
    },
  ],
  blog: [
    {
      date: "Apr 18, 2026",
      title: "Why I started HSXINNOVATIONS in Class 10",
      excerpt:
        "The story behind launching a dev agency as a student — what motivated me, the early struggles, and the lessons that came with it.",
    },
    {
      date: "Apr 10, 2026",
      title: "Building my first Firebase-powered project",
      excerpt:
        "How I integrated Firebase Auth and Realtime Database into a hostel booking site — and the bugs I fought along the way.",
    },
    {
      date: "Mar 28, 2026",
      title: "5 CSS tricks I use in every project",
      excerpt:
        "Tiny techniques that make modern websites feel polished — gradients, glassmorphism, smooth scroll and more.",
    },
  ],
  faq: [
    {
      q: "Are you really only in Class 10? Can I trust your work?",
      a: "Yes — I'm a Class 10 student at PW Vidyapeeth, Patna. But age is just a number. Check my certificates, projects and client testimonials. My code is clean, my designs are modern, and I treat every project seriously.",
    },
    {
      q: "How long does a typical website take?",
      a: "A simple landing page: 3–5 days. A multi-page business site: 1–2 weeks. Custom full-stack apps: 2–4 weeks depending on scope. I always communicate timelines upfront.",
    },
    {
      q: "Do you offer revisions?",
      a: "Absolutely. Starter sites include 3 rounds of revisions, Business sites include 7 days of free revisions, and Custom projects include unlimited revisions during the build phase.",
    },
    {
      q: "What's your payment process?",
      a: "50% advance to start work, 50% after final delivery. UPI, bank transfer or international payment for global clients. No hidden charges.",
    },
    {
      q: "Will you help after the website is delivered?",
      a: "Yes — 14 days of free post-delivery support for bug fixes and small tweaks. After that, I offer affordable maintenance plans if needed.",
    },
    {
      q: "Can you work with international clients?",
      a: "Of course. I work with clients worldwide and can accept payments in USD. All my packages are listed in both INR and USD for transparency.",
    },
  ],
};

export type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
  read: boolean;
};
