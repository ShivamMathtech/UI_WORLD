export default function ReviewsPage() {
  const reviews = [
    {
      name: "Sofia Tran",
      role: "Design Lead, Aurora Labs",
      rating: 5,
      quote:
        "Replaced our internal library. The previews and code tabs save hours every sprint.",
    },
    {
      name: "Micah Bennett",
      role: "Founder, ShipFast",
      rating: 5,
      quote:
        "Feels like a premium marketplace. The flow from preview to copy is perfect.",
    },
    {
      name: "Nia Johnson",
      role: "Frontend Engineer, Pivotal",
      rating: 4,
      quote:
        "Accessible components out of the box. Versioned code is a great addition.",
    },
  ];

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div>
          <p className="text-sm text-slate-400">Reviews</p>
          <h1 className="mt-2 text-4xl font-semibold">What teams say</h1>
          <p className="mt-3 text-sm text-slate-400">
            Curated feedback from verified users and creators.
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-[24px] border border-border/70 bg-card/60 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.role}</p>
                </div>
                <span className="text-xs text-slate-400">{"★".repeat(r.rating)}</span>
              </div>
              <p className="mt-4 text-sm text-slate-300">{r.quote}</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border/60 px-3 py-1 text-[10px] text-slate-400">
                <span>Verified</span>
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
