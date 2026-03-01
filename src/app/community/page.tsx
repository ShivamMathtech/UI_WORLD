export default function CommunityPage() {
  const threads = [
    {
      title: "Showcase: Glassmorphism SaaS",
      author: "Nova Studio",
      replies: 18,
      tags: ["Next.js", "Tailwind"],
    },
    {
      title: "Help: Auth form validation",
      author: "DevMira",
      replies: 7,
      tags: ["Forms", "zod"],
    },
    {
      title: "Release: Obsidian Dashboard v2",
      author: "Axiom Labs",
      replies: 42,
      tags: ["Analytics", "Charts"],
    },
  ];
  const events = [
    { name: "Community Call", date: "2026-03-12", type: "Live" },
    { name: "Component Jam", date: "2026-04-02", type: "Hack" },
  ];

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div>
          <p className="text-sm text-slate-400">Community</p>
          <h1 className="mt-2 text-4xl font-semibold">
            Connect, share, and learn
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Join discussions, ask questions, and showcase your builds.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.65fr_0.35fr]">
          <div className="space-y-4">
            {threads.map((t) => (
              <div
                key={t.title}
                className="rounded-[24px] border border-border/70 bg-card/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{t.title}</p>
                  <span className="rounded-full border border-border/60 px-3 py-1 text-[10px] text-slate-400">
                    {t.replies} replies
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">by {t.author}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-slate-400">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/60 px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <aside className="space-y-4">
            <div className="rounded-[24px] border border-border/70 bg-card/60 p-6">
              <p className="text-sm font-semibold">Events</p>
              <div className="mt-3 space-y-3">
                {events.map((e) => (
                  <div
                    key={e.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="text-slate-400">
                      <p>{e.name}</p>
                      <p className="text-[11px]">{e.date}</p>
                    </div>
                    <span className="rounded-full border border-border/60 px-2 py-1 text-[10px] text-slate-400">
                      {e.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-border/70 bg-card/60 p-6">
              <p className="text-sm font-semibold">Submit a component</p>
              <p className="mt-2 text-xs text-slate-400">
                Share your work with the community and earn revenue.
              </p>
              <button className="mt-4 w-full rounded-full bg-primary px-4 py-2 text-xs text-white">
                Get started
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
