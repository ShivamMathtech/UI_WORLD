export default function PricingPage() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      detail: "Free forever",
      perks: ["50+ free components", "Community reviews", "Public collections"],
      cta: "Start for free",
    },
    {
      name: "Pro",
      price: "$29",
      detail: "per month",
      perks: ["150+ premium components", "Team license", "Priority updates"],
      cta: "Upgrade to Pro",
      featured: true,
    },
    {
      name: "Studio",
      price: "$149",
      detail: "per month",
      perks: ["Unlimited seats", "Private vaults", "Enterprise SSO"],
      cta: "Contact sales",
    },
  ];

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm text-slate-400">Pricing</p>
          <h1 className="mt-2 text-4xl font-semibold">Flexible plans</h1>
          <p className="mt-3 text-sm text-slate-400">
            Choose a plan that fits your team and scale when you’re ready.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[28px] border border-border/70 bg-card/60 p-6 ${
                tier.featured ? "shadow-[var(--shadow-glow)]" : ""
              }`}
            >
              <p className="text-sm text-slate-400">{tier.name}</p>
              <p className="mt-2 text-4xl font-semibold">{tier.price}</p>
              <p className="text-xs text-slate-400">{tier.detail}</p>
              <div className="mt-6 space-y-2 text-xs text-slate-300">
                {tier.perks.map((perk) => (
                  <p key={perk}>• {perk}</p>
                ))}
              </div>
              <button className="mt-6 w-full rounded-full bg-primary px-4 py-2 text-xs text-white">
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
