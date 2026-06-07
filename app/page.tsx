export default function Home() {
  const faqs = [
    {
      q: "How does the CSS unused rule detector work?",
      a: "You upload your CSS files or provide a URL. Our engine uses static analysis and headless browser automation to cross-reference every selector against your actual HTML, flagging rules that never match any element."
    },
    {
      q: "What kind of report do I get?",
      a: "You receive a downloadable report listing every unused selector, the file it came from, and the potential byte savings — plus prioritized recommendations for what to remove first."
    },
    {
      q: "Is it safe to remove the flagged CSS?",
      a: "The tool marks rules as unused based on a full crawl of your site. We recommend reviewing dynamic or JavaScript-injected classes before deleting, and the report clearly labels any rules that may be conditionally applied."
    }
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-3xl w-full text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Unused CSS Rules<br />
          <span className="text-[#58a6ff]">Across Your Entire Codebase</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload CSS files or provide a URL. Our engine crawls your site, detects every dead selector, and generates a downloadable report with optimization recommendations — in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Detecting – $12/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            See How It Works
          </a>
        </div>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for first scan &middot; Cancel anytime</p>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-3xl w-full mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Upload or Enter URL", desc: "Provide your CSS files or paste your site URL. Supports single files, ZIP archives, and live websites." },
            { step: "2", title: "Automated Analysis", desc: "Our headless browser crawls every page and cross-references each CSS selector against the real DOM." },
            { step: "3", title: "Download Report", desc: "Get a detailed report with unused rules, byte savings, and safe-to-delete recommendations." }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="w-9 h-9 rounded-full bg-[#58a6ff] text-[#0d1117] font-bold flex items-center justify-center mb-4 text-sm">{step}</div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-[#8b949e] text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$12<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to ship leaner CSS</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited CSS file uploads",
              "Live website crawling",
              "Downloadable PDF & JSON reports",
              "Unused selector highlighting",
              "Byte savings estimates",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">&#10003;</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#6e7681] text-xs">
        &copy; {new Date().getFullYear()} CSS Unused Rule Detector. All rights reserved.
      </footer>
    </main>
  );
}
