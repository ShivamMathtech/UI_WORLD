export default function DocsPage() {
  const sections = [
    {
      title: "Getting Started",
      items: ["Project setup", "Folder structure", "TypeScript config"],
    },
    {
      title: "Installation",
      items: ["Install dependencies", "Set environment variables", "Run dev"],
    },
    {
      title: "API",
      items: ["Components API", "Props reference", "Theming tokens"],
    },
    {
      title: "Components",
      items: ["Navigation", "Forms", "Data display", "Feedback"],
    },
    {
      title: "CLI",
      items: ["npx componentvault add", "Scaffolding", "Templates"],
    },
  ];

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div>
          <p className="text-sm text-slate-400">Docs</p>
          <h1 className="mt-2 text-4xl font-semibold">Documentation</h1>
          <p className="mt-3 text-sm text-slate-400">
            Explore the basics, APIs, and patterns to build with ComponentVault.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.35fr_0.65fr]">
          <aside className="rounded-[24px] border border-border/70 bg-card/60 p-6">
            <p className="text-sm font-semibold">Contents</p>
            <div className="mt-4 space-y-3 text-xs">
              {sections.map((s) => (
                <div key={s.title} className="flex items-center justify-between">
                  <span className="text-slate-400">{s.title}</span>
                  <span className="rounded-full border border-border/60 px-2 py-1 text-[10px] text-slate-400">
                    {s.items.length}
                  </span>
                </div>
              ))}
            </div>
          </aside>
          <div className="space-y-6">
            {sections.map((s) => (
              <section
                key={s.title}
                className="rounded-[24px] border border-border/70 bg-card/60 p-6"
              >
                <p className="text-sm font-semibold">{s.title}</p>
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  {s.items.map((i) => (
                    <li key={i}>• {i}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
