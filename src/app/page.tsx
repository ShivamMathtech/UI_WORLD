"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

const categories = [
  "Navbar",
  "Dashboard Cards",
  "Pricing Sections",
  "Hero Sections",
  "Authentication Forms",
  "Tables",
  "Charts",
  "Modals",
  "Timeline",
  "E-commerce",
  "Chat UI",
  "Landing Templates",
];

const features = [
  {
    title: "Copy-paste ready",
    description:
      "Cleanly structured TSX with Tailwind utilities and dependency hints.",
  },
  {
    title: "Live preview",
    description: "Interactive sandbox, responsive breakpoints, and dark mode.",
  },
  {
    title: "Production-grade",
    description:
      "ARIA-first, accessible, and tuned for Next.js 14+ performance.",
  },
  {
    title: "Monetization built-in",
    description: "Free + premium, subscription access, and one-time purchases.",
  },
];

const components = [
  {
    name: "Aurora Navbar",
    category: "Navigation",
    framework: "Next.js",
    price: "Pro",
    rating: "4.9",
    preview: "navbar",
    code: {
      tsx: `export function AuroraNavbar() {
  return (
    <header className="flex items-center justify-between rounded-2xl border border-border bg-card/70 px-5 py-4">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary">
          CV
        </span>
        <span className="text-sm font-semibold">ComponentVault</span>
      </div>
      <button className="rounded-full bg-primary px-4 py-2 text-xs text-white">
        Preview
      </button>
    </header>
  );
}`,
      tailwind: `<header className="flex items-center justify-between rounded-2xl border border-border bg-card/70 px-5 py-4">
  <div className="flex items-center gap-3">
    <span className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary">CV</span>
    <span className="text-sm font-semibold">ComponentVault</span>
  </div>
  <button className="rounded-full bg-primary px-4 py-2 text-xs text-white">Preview</button>
</header>`,
      css: `.navbar {
  display: flex;
  justify-content: space-between;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card) 70%, transparent);
  padding: 16px 20px;
}`,
    },
  },
  {
    name: "Obsidian Dashboard",
    category: "Analytics",
    framework: "React",
    price: "Pro",
    rating: "4.8",
    preview: "dashboard",
    code: {
      tsx: `export function ObsidianDashboardCard() {
  return (
    <section className="grid gap-4 rounded-2xl border border-border bg-card/70 p-6">
      <h3 className="text-sm font-semibold">Monthly Active Users</h3>
      <p className="text-3xl font-semibold">128,430</p>
      <div className="h-2 rounded-full bg-primary/20">
        <div className="h-2 w-2/3 rounded-full bg-primary" />
      </div>
    </section>
  );
}`,
      tailwind: `<section className="grid gap-4 rounded-2xl border border-border bg-card/70 p-6">
  <h3 className="text-sm font-semibold">Monthly Active Users</h3>
  <p className="text-3xl font-semibold">128,430</p>
  <div className="h-2 rounded-full bg-primary/20">
    <div className="h-2 w-2/3 rounded-full bg-primary" />
  </div>
</section>`,
      css: `.dashboard-card {
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card) 70%, transparent);
  padding: 24px;
}`,
    },
  },
  {
    name: "Pulse Pricing",
    category: "Pricing",
    framework: "Next.js",
    price: "Free",
    rating: "4.7",
    preview: "pricing",
    code: {
      tsx: `export function PulsePricing() {
  return (
    <div className="rounded-2xl border border-border bg-card/70 p-6">
      <p className="text-xs text-slate-400">Pro</p>
      <p className="mt-2 text-3xl font-semibold">$29</p>
      <button className="mt-6 rounded-full bg-primary px-4 py-2 text-xs text-white">
        Upgrade
      </button>
    </div>
  );
}`,
      tailwind: `<div className="rounded-2xl border border-border bg-card/70 p-6">
  <p className="text-xs text-slate-400">Pro</p>
  <p className="mt-2 text-3xl font-semibold">$29</p>
  <button className="mt-6 rounded-full bg-primary px-4 py-2 text-xs text-white">Upgrade</button>
</div>`,
      css: `.pricing-card {
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card) 70%, transparent);
  padding: 24px;
}`,
    },
  },
  {
    name: "Nebula Auth",
    category: "Forms",
    framework: "React",
    price: "Free",
    rating: "4.6",
    preview: "auth",
    code: {
      tsx: `export function NebulaAuthForm() {
  return (
    <form className="grid gap-3 rounded-2xl border border-border bg-card/70 p-6">
      <input className="rounded-xl border border-border bg-background/60 px-3 py-2 text-xs" placeholder="Email" />
      <input className="rounded-xl border border-border bg-background/60 px-3 py-2 text-xs" placeholder="Password" />
      <button className="rounded-full bg-primary px-4 py-2 text-xs text-white">Sign in</button>
    </form>
  );
}`,
      tailwind: `<form className="grid gap-3 rounded-2xl border border-border bg-card/70 p-6">
  <input className="rounded-xl border border-border bg-background/60 px-3 py-2 text-xs" placeholder="Email" />
  <input className="rounded-xl border border-border bg-background/60 px-3 py-2 text-xs" placeholder="Password" />
  <button className="rounded-full bg-primary px-4 py-2 text-xs text-white">Sign in</button>
</form>`,
      css: `.auth-card {
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card) 70%, transparent);
  padding: 24px;
}`,
    },
  },
  {
    name: "Glacier Tabs",
    category: "UI",
    framework: "Next.js",
    price: "Pro",
    rating: "4.9",
    preview: "tabs",
    code: {
      tsx: `export function GlacierTabs() {
  return (
    <div className="rounded-2xl border border-border bg-card/70 p-5">
      <div className="flex gap-2 text-xs">
        <button className="rounded-full bg-primary/20 px-3 py-1 text-primary">Overview</button>
        <button className="rounded-full border border-border/60 px-3 py-1">API</button>
        <button className="rounded-full border border-border/60 px-3 py-1">Changelog</button>
      </div>
    </div>
  );
}`,
      tailwind: `<div className="rounded-2xl border border-border bg-card/70 p-5">
  <div className="flex gap-2 text-xs">
    <button className="rounded-full bg-primary/20 px-3 py-1 text-primary">Overview</button>
    <button className="rounded-full border border-border/60 px-3 py-1">API</button>
    <button className="rounded-full border border-border/60 px-3 py-1">Changelog</button>
  </div>
</div>`,
      css: `.tabs {
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card) 70%, transparent);
  padding: 20px;
}`,
    },
  },
  {
    name: "Signal Toasts",
    category: "Feedback",
    framework: "React",
    price: "Free",
    rating: "4.5",
    preview: "toasts",
    code: {
      tsx: `export function SignalToasts() {
  return (
    <div className="grid gap-2">
      <div className="rounded-2xl border border-border bg-card/70 px-4 py-3 text-xs">
        ✅ Deployment completed
      </div>
      <div className="rounded-2xl border border-border bg-card/70 px-4 py-3 text-xs">
        ⚡ New update available
      </div>
    </div>
  );
}`,
      tailwind: `<div className="grid gap-2">
  <div className="rounded-2xl border border-border bg-card/70 px-4 py-3 text-xs">✅ Deployment completed</div>
  <div className="rounded-2xl border border-border bg-card/70 px-4 py-3 text-xs">⚡ New update available</div>
</div>`,
      css: `.toast {
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card) 70%, transparent);
  padding: 12px 16px;
}`,
    },
  },
];

const reviews = [
  {
    name: "Sofia Tran",
    role: "Design Lead, Aurora Labs",
    quote:
      "ComponentVault replaced three internal libraries. Reviews and code tabs save hours every sprint.",
  },
  {
    name: "Micah Bennett",
    role: "Founder, ShipFast",
    quote:
      "The preview + copy flow feels like a premium marketplace. Clients love the polish.",
  },
  {
    name: "Nia Johnson",
    role: "Frontend Engineer, Pivotal",
    quote:
      "The components are accessible out of the box. The diffable versions are a game changer.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "$0",
    detail: "Free forever",
    perks: ["50+ free components", "Community reviews", "Public collections"],
  },
  {
    name: "Pro",
    price: "$29",
    detail: "per month",
    perks: ["150+ premium components", "Team license", "Priority updates"],
  },
  {
    name: "Studio",
    price: "$149",
    detail: "per month",
    perks: ["Unlimited seats", "Private vaults", "Enterprise SSO"],
  },
];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") {
      return "dark";
    }
    const stored = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    if (stored === "light" || stored === "dark") {
      return stored;
    }
    return prefersDark ? "dark" : "light";
  });
  const [codeTab, setCodeTab] = useState<"tsx" | "tailwind" | "css">("tsx");
  const [componentTabs, setComponentTabs] = useState<
    Record<string, "tsx" | "tailwind" | "css">
  >({});

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", theme);
    }
  }, [theme]);

  const codeSnippet = useMemo(() => {
    if (codeTab === "tailwind") {
      return `<div className="rounded-3xl border border-border bg-card/70 p-8 shadow-[var(--shadow-soft)]">
  <h3 className="text-xl font-semibold">Aurora Navbar</h3>
  <p className="text-sm text-slate-400">Navigation / Next.js</p>
</div>`;
    }
    if (codeTab === "css") {
      return `.preview-card {
  border-radius: 24px;
  background: rgba(17, 24, 39, 0.6);
  box-shadow: var(--shadow-soft);
}`;
    }
    return `export function AuroraNavbar() {
  return (
    <nav className="flex items-center justify-between rounded-3xl border border-border bg-card/60 px-6 py-4">
      <span className="text-sm font-semibold">ComponentVault</span>
      <div className="flex gap-3">
        <button className="rounded-full border px-4 py-2 text-xs">
          Docs
        </button>
        <button className="rounded-full bg-primary px-4 py-2 text-xs text-white">
          Live Preview
        </button>
      </div>
    </nav>
  );
}`;
  }, [codeTab]);

  const previewNodes: Record<string, ReactNode> = {
    navbar: (
      <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/60 px-4 py-3 text-xs">
        <span className="font-semibold">ComponentVault</span>
        <div className="flex gap-2 text-[10px] text-slate-400">
          <span>Docs</span>
          <span>Pricing</span>
          <span>Login</span>
        </div>
      </div>
    ),
    dashboard: (
      <div className="grid gap-3 rounded-2xl border border-border/60 bg-background/60 p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Active users</span>
          <span className="font-semibold">+12%</span>
        </div>
        <div className="h-16 rounded-xl bg-[linear-gradient(120deg,#6366f155,#22d3ee33)]" />
      </div>
    ),
    pricing: (
      <div className="rounded-2xl border border-border/60 bg-background/60 p-4 text-xs">
        <p className="text-slate-400">Pro plan</p>
        <p className="mt-2 text-2xl font-semibold">$29</p>
        <button className="mt-4 rounded-full bg-primary px-3 py-2 text-[10px] text-white">
          Upgrade
        </button>
      </div>
    ),
    auth: (
      <div className="grid gap-2 rounded-2xl border border-border/60 bg-background/60 p-4 text-xs">
        <div className="h-8 rounded-xl border border-border/60 bg-background/70" />
        <div className="h-8 rounded-xl border border-border/60 bg-background/70" />
        <button className="rounded-full bg-primary px-3 py-2 text-[10px] text-white">
          Sign in
        </button>
      </div>
    ),
    tabs: (
      <div className="flex gap-2 rounded-2xl border border-border/60 bg-background/60 p-4 text-[10px] text-slate-400">
        <span className="rounded-full bg-primary/20 px-3 py-1 text-primary">
          Overview
        </span>
        <span className="rounded-full border border-border/60 px-3 py-1">
          API
        </span>
        <span className="rounded-full border border-border/60 px-3 py-1">
          Changelog
        </span>
      </div>
    ),
    toasts: (
      <div className="grid gap-2 rounded-2xl border border-border/60 bg-background/60 p-4 text-[10px]">
        <div className="rounded-xl border border-border/60 bg-background/70 px-3 py-2">
          ✅ Deployment completed
        </div>
        <div className="rounded-xl border border-border/60 bg-background/70 px-3 py-2">
          ⚡ New update available
        </div>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6366f140,transparent_55%)]" />
        <div className="absolute right-[-20%] top-[-25%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,#22d3ee66,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-25%] left-[-10%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,#8b5cf666,transparent_70%)] blur-3xl" />

        <header className="relative z-10 px-6 pt-8 sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-border/60 bg-card/60 px-5 py-4 shadow-[var(--shadow-soft)] backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-primary/20 text-primary flex items-center justify-center font-semibold">
                CV
              </div>
              <div>
                <p className="text-sm font-semibold">ComponentVault</p>
                <p className="text-xs text-slate-400">
                  Marketplace + Code Library
                </p>
              </div>
            </div>
            <nav className="hidden items-center gap-6 text-sm text-slate-400 lg:flex">
              <span className="text-foreground">Browse</span>
              <span>Pricing</span>
              <span>Reviews</span>
              <span>Docs</span>
              <span>Community</span>
            </nav>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-border/60 bg-background/40 px-4 py-2 text-xs text-slate-400 sm:flex">
                <span>Search components</span>
                <span className="rounded-full bg-primary/20 px-2 py-1 text-[10px] text-primary">
                  ⌘ K
                </span>
              </div>
              <button
                className="rounded-full border border-border/60 px-4 py-2 text-xs"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
              <button className="rounded-full bg-primary px-4 py-2 text-xs text-white">
                Sign in
              </button>
            </div>
          </div>
        </header>

        <section className="relative z-10 px-6 pb-16 pt-14 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-2 text-xs text-slate-400">
                <span className="h-2 w-2 rounded-full bg-accent" />
                150+ reusable React & Next.js components
              </div>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Build premium UI faster with a
                <span className="text-primary"> component marketplace</span>
                engineered for modern teams.
              </h1>
              <p className="max-w-xl text-base text-slate-400">
                ComponentVault combines curated UI kits, verified reviews, live
                previews, and copy-ready code to accelerate every React and
                Next.js build.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-primary px-6 py-3 text-sm text-white shadow-[var(--shadow-glow)]">
                  Explore components
                </button>
                <button className="rounded-full border border-border/70 px-6 py-3 text-sm">
                  Watch demo
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-border/70 bg-card/70 p-4">
                  <p className="text-sm text-slate-400">Downloads</p>
                  <p className="text-2xl font-semibold">1.2M+</p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-card/70 p-4">
                  <p className="text-sm text-slate-400">Creators</p>
                  <p className="text-2xl font-semibold">980+</p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-card/70 p-4">
                  <p className="text-sm text-slate-400">Components</p>
                  <p className="text-2xl font-semibold">156</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-[32px] border border-border/70 bg-card/70 p-6 shadow-[var(--shadow-soft)] backdrop-blur">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Featured build</p>
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary">
                    Pro
                  </span>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="h-32 rounded-2xl border border-border/50 bg-[radial-gradient(circle_at_top,#6366f133,transparent_70%)]" />
                  <div>
                    <p className="text-lg font-semibold">Glassmorphism SaaS</p>
                    <p className="text-sm text-slate-400">
                      Landing + pricing + onboarding screens
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                    <span className="rounded-full border border-border/60 px-3 py-1">
                      Next.js
                    </span>
                    <span className="rounded-full border border-border/60 px-3 py-1">
                      Tailwind
                    </span>
                    <span className="rounded-full border border-border/60 px-3 py-1">
                      Framer
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-border/70 bg-card/60 p-4"
                  >
                    <p className="text-sm font-semibold">{feature.title}</p>
                    <p className="text-xs text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Browse by category</p>
            <h2 className="text-3xl font-semibold">
              Find the perfect component in seconds
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-border/70 px-4 py-2 text-xs">
              Most popular
            </button>
            <button className="rounded-full border border-border/70 px-4 py-2 text-xs">
              Newest
            </button>
            <button className="rounded-full border border-border/70 px-4 py-2 text-xs">
              Free
            </button>
            <button className="rounded-full border border-border/70 px-4 py-2 text-xs">
              Pro
            </button>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-border/70 bg-card/70 p-5 transition hover:-translate-y-1 hover:border-primary/40"
            >
              <p className="text-sm text-slate-400">Category</p>
              <p className="text-lg font-semibold">{item}</p>
              <p className="mt-6 text-xs text-slate-400">12 templates</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 lg:px-16">
        <div className="rounded-[40px] border border-border/70 bg-card/60 p-8 shadow-[var(--shadow-soft)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">Component previews</p>
              <h3 className="text-2xl font-semibold">
                Live preview + code for every component
              </h3>
            </div>
            <button className="rounded-full border border-border/70 px-4 py-2 text-xs">
              View all
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {components.map((component) => {
              const activeTab = componentTabs[component.name] ?? "tsx";
              return (
                <div
                  key={component.name}
                  className="rounded-3xl border border-border/70 bg-background/50 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{component.name}</p>
                    <span className="rounded-full border border-border/60 px-3 py-1 text-[10px] text-slate-400">
                      {component.price}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    {component.category} • {component.framework}
                  </p>
                  <div className="mt-4 rounded-2xl border border-border/60 bg-card/60 p-4">
                    {previewNodes[component.preview]}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                    {(["tsx", "tailwind", "css"] as const).map((tab) => (
                      <button
                        key={tab}
                        className={`rounded-full border px-3 py-1 ${
                          activeTab === tab
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border/60"
                        }`}
                        onClick={() =>
                          setComponentTabs((prev) => ({
                            ...prev,
                            [component.name]: tab,
                          }))
                        }
                      >
                        {tab.toUpperCase()}
                      </button>
                    ))}
                    <button
                      className="rounded-full border border-border/60 px-3 py-1"
                      onClick={() => {
                        if (typeof navigator !== "undefined") {
                          navigator.clipboard?.writeText(
                            component.code[activeTab],
                          );
                        }
                      }}
                    >
                      Copy
                    </button>
                  </div>
                  <div className="mt-4 rounded-2xl border border-border/60 bg-background/60 p-4">
                    <pre className="text-[10px] leading-relaxed text-slate-300 whitespace-pre-wrap">
                      {component.code[activeTab]}
                    </pre>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                    <span>★ {component.rating}</span>
                    <span>Preview ready</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[36px] border border-border/70 bg-card/60 p-6 shadow-[var(--shadow-soft)]">
            <p className="text-sm text-slate-400">Component detail</p>
            <h3 className="mt-3 text-2xl font-semibold">Aurora Navbar</h3>
            <p className="mt-2 text-sm text-slate-400">
              Live preview, dependency list, and versioned code tabs in a single
              flow.
            </p>
            <div className="mt-6 h-64 rounded-3xl border border-border/60 bg-[radial-gradient(circle_at_top,#6366f144,transparent_70%)]" />
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/60 bg-background/60 p-4">
                <p className="text-xs text-slate-400">Dependencies</p>
                <p className="text-sm font-semibold">Framer Motion</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/60 p-4">
                <p className="text-xs text-slate-400">Version</p>
                <p className="text-sm font-semibold">v2.4.1</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/60 p-4">
                <p className="text-xs text-slate-400">Install</p>
                <p className="text-sm font-semibold">npm i @cv/ui</p>
              </div>
            </div>
          </div>
          <div className="rounded-[36px] border border-border/70 bg-card/60 p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Code tabs</p>
              <button className="rounded-full border border-border/60 px-3 py-1 text-xs">
                Copy code
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {(["tsx", "tailwind", "css"] as const).map((tab) => (
                <button
                  key={tab}
                  className={`rounded-full border px-4 py-2 ${
                    codeTab === tab
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/60 text-slate-400"
                  }`}
                  onClick={() => setCodeTab(tab)}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="mt-6 rounded-3xl border border-border/60 bg-background/60 p-5">
              <pre className="text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                {codeSnippet}
              </pre>
            </div>
            <div className="mt-6 rounded-3xl border border-border/60 bg-background/60 p-5">
              <p className="text-xs text-slate-400">Usage example</p>
              <p className="mt-2 text-sm">
                Import the component, drop it into your layout, and customize
                tokens with the built-in theme switcher.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-[32px] border border-border/70 bg-card/60 p-6">
              <p className="text-sm text-slate-400">Review system</p>
              <h3 className="mt-3 text-2xl font-semibold">
                Verified feedback that builds trust
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                5-star ratings, verified purchase badges, and creator profiles
                provide confidence before every download.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="rounded-full bg-success/20 px-3 py-1 text-xs text-success">
                  4.9 / 5 average
                </div>
                <div className="rounded-full border border-border/60 px-3 py-1 text-xs text-slate-400">
                  3.2k reviews
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-border/70 bg-card/60 p-6">
              <p className="text-sm text-slate-400">Creator profile</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-primary/20" />
                <div>
                  <p className="text-sm font-semibold">Nova Studio</p>
                  <p className="text-xs text-slate-400">
                    82 components • 4.9 rating
                  </p>
                </div>
              </div>
              <button className="mt-6 w-full rounded-full border border-border/60 px-4 py-2 text-xs">
                View profile
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="rounded-[28px] border border-border/70 bg-card/60 p-5"
              >
                <p className="text-sm font-semibold">{review.name}</p>
                <p className="text-xs text-slate-400">{review.role}</p>
                <p className="mt-4 text-sm text-slate-300">{review.quote}</p>
              </div>
            ))}
            <div className="rounded-[28px] border border-primary/30 bg-primary/10 p-5">
              <p className="text-sm font-semibold">Community submission</p>
              <p className="mt-3 text-sm text-slate-300">
                Upload components, earn revenue, and collaborate with a creator
                network.
              </p>
              <button className="mt-6 rounded-full bg-primary px-4 py-2 text-xs text-white">
                Submit a component
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="rounded-[40px] border border-border/70 bg-card/60 p-10 shadow-[var(--shadow-soft)]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm text-slate-400">Monetization</p>
              <h3 className="mt-3 text-3xl font-semibold">
                Flexible plans for teams at every stage
              </h3>
            </div>
            <button className="rounded-full border border-border/70 px-4 py-2 text-xs">
              Compare plans
            </button>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricing.map((tier) => (
              <div
                key={tier.name}
                className="rounded-[28px] border border-border/70 bg-background/50 p-6"
              >
                <p className="text-sm text-slate-400">{tier.name}</p>
                <p className="mt-2 text-3xl font-semibold">{tier.price}</p>
                <p className="text-xs text-slate-400">{tier.detail}</p>
                <div className="mt-6 space-y-2 text-xs text-slate-300">
                  {tier.perks.map((perk) => (
                    <p key={perk}>• {perk}</p>
                  ))}
                </div>
                <button className="mt-6 w-full rounded-full bg-primary px-4 py-2 text-xs text-white">
                  Start {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="rounded-[40px] border border-border/70 bg-[radial-gradient(circle_at_top,#6366f140,transparent_60%)] p-10 text-center shadow-[var(--shadow-soft)]">
          <h3 className="text-3xl font-semibold">
            Launch your component ecosystem
          </h3>
          <p className="mt-3 text-sm text-slate-400">
            Ship ComponentVault with payments, admin workflows, and scalable
            architecture ready to grow.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-primary px-6 py-3 text-sm text-white">
              Start building
            </button>
            <button className="rounded-full border border-border/70 px-6 py-3 text-sm">
              Talk to sales
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 px-6 py-10 text-xs text-slate-400 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              ComponentVault
            </p>
            <p>Premium component marketplace for modern React teams.</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <span>Docs</span>
            <span>API</span>
            <span>Support</span>
            <span>Status</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
