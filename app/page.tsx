export default function Home() {
  const features = [
    "Missing meta titles & descriptions",
    "Broken canonical tags",
    "Duplicate content detection",
    "Image alt text audit",
    "Webflow CMS SEO gaps",
    "Structured data validation"
  ];

  const faqs = [
    {
      q: "How does the Webflow SEO scanner work?",
      a: "Enter your Webflow site URL and our crawler checks every page for common Webflow SEO issues — missing tags, broken canonicals, CMS collection gaps, and more — then generates a prioritized fix report."
    },
    {
      q: "Do I need a Webflow API key?",
      a: "No API key required for the public audit. For deeper CMS and collection-level audits, you can optionally connect your Webflow account to unlock full coverage."
    },
    {
      q: "What's included in the $12/mo plan?",
      a: "Unlimited site audits, full issue reports with fix recommendations, PDF export, and email alerts when new SEO issues are detected on your monitored sites."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Webflow SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Automated SEO Audits<br />
          <span className="text-[#58a6ff]">for Webflow Sites</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Instantly scan your Webflow site for platform-specific SEO issues and get actionable recommendations to rank higher — no guesswork.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Auditing — $12/mo
        </a>
        <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 text-sm text-[#c9d1d9]">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left space-y-2 mb-8">
            {["Unlimited site audits", "Full issue reports + fix guides", "PDF export", "Email monitoring alerts", "CMS & collection audits"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl px-6 py-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
