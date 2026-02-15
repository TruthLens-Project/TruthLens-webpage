import Link from "next/link";

export default function VerifyPage() {
  return (
    <>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-purple-900/30 bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded bg-gradient-to-br from-violet-600 to-purple-600 text-white">
                  <span className="material-icons text-xl">lens</span>
                </div>
                <span className="font-bold text-xl tracking-tight text-white">Truth Lens</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <span className="material-icons text-sm">search</span>
                </span>
                <input className="w-64 pl-10 pr-4 py-1.5 rounded-full border border-purple-800/40 bg-card-dark text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-white placeholder-slate-500" placeholder="Paste URL or text to verify..." type="text" />
              </div>
              <button className="p-2 rounded-full text-slate-400 hover:text-violet-400 transition-colors">
                <span className="material-icons">notifications</span>
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-500 to-pink-500 overflow-hidden border-2 border-purple-800/40">
                <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvXshUcHneAM4aVIIBeNmX1msw99NfUBG9g-hIhRIyz2g9q-6xf3nqPGXG1yPWsZm6lTQGlKDm5YlQlcDak6TlOOXIN5P-qcckQ_YP42wnROg1NEBwDp4o3mt4Sdrz1Cs970NhJ5zPImolRkhejYPGWOcm366SdxZ7tgjQOuCnTUjOhnr72VXX1cpQL26NU0dKs_p_i_9PAjomAgooy7xvmRb1wr7aY3-qHq4n0nlg4GFf2jICvqCYSso3ALHij7qSjPBzUpupNwiB" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Header Section */}
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <nav className="flex text-sm text-slate-400 mb-2">
                <Link href="/" className="hover:text-violet-400 transition-colors">Dashboard</Link>
                <span className="mx-2">/</span>
                <Link href="/explore" className="hover:text-violet-400 transition-colors">Verifications</Link>
                <span className="mx-2">/</span>
                <span className="text-white truncate max-w-[200px] md:max-w-xs">Global Energy Transition Report 2024</span>
              </nav>
              <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Analysis: &quot;Global Energy Transition accelerated by 200% in Q3&quot;
              </h1>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="material-icons text-base">schedule</span>
                  Verified 2 hours ago
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-icons text-base">language</span>
                  Source: The Daily Chronicle
                </span>
                <span className="px-2 py-0.5 rounded text-xs font-medium bg-purple-900/30 text-slate-300 border border-purple-800/30">
                  ID: #VER-8922
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-purple-800/40 hover:bg-card-dark-lighter transition-colors text-sm font-medium">
                <span className="material-icons text-base">share</span>
                Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg shadow-violet-500/20 transition-all text-sm font-medium">
                <span className="material-icons text-base">file_download</span>
                Export PDF
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Verdict & Summary (Sticky) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
            {/* Verdict Card */}
            <div className="bg-card-dark rounded-xl p-6 shadow-sm border border-purple-800/30 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-success/50 via-success to-success/50"></div>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Truth Score</h3>
              {/* Radial Gauge */}
              <div className="relative w-40 h-40 mx-auto mb-4">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="#3b1f5c" strokeWidth="8"></circle>
                  <circle className="gauge-circle" cx="50" cy="50" fill="none" r="45" stroke="#10b981" strokeDasharray="283" strokeDashoffset="42" strokeLinecap="round" strokeWidth="8"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-white">85</span>
                  <span className="text-xs text-slate-500 uppercase">/ 100</span>
                </div>
              </div>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-success/10 text-success border border-success/20 font-bold text-sm mb-4">
                <span className="material-icons text-base mr-1">check_circle</span>
                MOSTLY TRUE
              </div>
              <div className="text-left bg-card-dark-lighter rounded-lg p-4 text-sm leading-relaxed border border-purple-800/30">
                <p className="text-slate-300">
                  <span className="font-semibold text-violet-400">Summary:</span> While the core claim regarding renewable growth is accurate based on IEA data, the timeline mentioned is off by approx. 6 months.
                </p>
              </div>
            </div>
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card-dark p-4 rounded-xl border border-purple-800/30">
                <div className="text-xs text-slate-500 mb-1">Citations</div>
                <div className="text-2xl font-bold text-white">12</div>
              </div>
              <div className="bg-card-dark p-4 rounded-xl border border-purple-800/30">
                <div className="text-xs text-slate-500 mb-1">Sentiment</div>
                <div className="text-2xl font-bold text-violet-400">Neutral</div>
              </div>
            </div>
          </aside>

          {/* Center Column: Main Analysis */}
          <section className="lg:col-span-6 space-y-6">
            {/* AI Nuance Analysis */}
            <div className="bg-gradient-to-br from-violet-600/5 to-card-dark rounded-xl p-6 border border-violet-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-icons text-8xl text-violet-500">psychology</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-icons text-violet-400">auto_awesome</span>
                  <h2 className="font-semibold text-lg text-white">AI Context &amp; Nuance Analysis</h2>
                </div>
                <p className="text-slate-300 leading-relaxed mb-4">
                  The article employs emotive language in the introduction but shifts to data-driven reporting in the body. The &quot;200% acceleration&quot; figure refers specifically to solar capacity additions, not the entire energy sector, which is a critical distinction missing in the headline.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-white/5 text-xs font-medium text-slate-500 border border-purple-800/30">#SensationalistHeadline</span>
                  <span className="px-2 py-1 rounded bg-white/5 text-xs font-medium text-slate-500 border border-purple-800/30">#DataMisrepresentation</span>
                </div>
              </div>
            </div>

            {/* Key Findings / Claims */}
            <div className="bg-card-dark rounded-xl border border-purple-800/30 overflow-hidden">
              <div className="p-5 border-b border-purple-800/30 flex justify-between items-center bg-card-dark-lighter/30">
                <h3 className="font-bold text-lg text-white">Key Findings &amp; Fact Checks</h3>
                <span className="text-xs text-slate-500">3 Claims Analyzed</span>
              </div>
              <div className="divide-y divide-purple-800/20">
                {/* Claim 1 */}
                <div className="p-5 hover:bg-card-dark-lighter/50 transition-colors">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h4 className="font-medium text-slate-200">&quot;Solar capacity doubled in Q3 alone.&quot;</h4>
                    <span className="shrink-0 px-2 py-1 rounded bg-success/10 text-success border border-success/20 text-xs font-bold uppercase">Supported</span>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">
                    Verified against International Energy Agency (IEA) Q3 report. Global solar capacity additions reached record highs.
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="material-icons text-sm text-violet-400">link</span>
                    <a className="text-violet-400 hover:underline" href="#">Source: IEA Report 2024 pg. 45</a>
                  </div>
                </div>
                {/* Claim 2 */}
                <div className="p-5 hover:bg-card-dark-lighter/50 transition-colors">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h4 className="font-medium text-slate-200">&quot;Coal plants are shutting down globally at a rate of 5 per week.&quot;</h4>
                    <span className="shrink-0 px-2 py-1 rounded bg-danger/10 text-danger border border-danger/20 text-xs font-bold uppercase">Refuted</span>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">
                    Data suggests a net increase in coal capacity in Asia, offsetting closures in Europe and North America. The rate is closer to 1 per week globally.
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="material-icons text-sm text-violet-400">link</span>
                    <a className="text-violet-400 hover:underline" href="#">Source: Global Energy Monitor</a>
                  </div>
                </div>
                {/* Claim 3 */}
                <div className="p-5 hover:bg-card-dark-lighter/50 transition-colors">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h4 className="font-medium text-slate-200">&quot;Government subsidies increased by $50B.&quot;</h4>
                    <span className="shrink-0 px-2 py-1 rounded bg-warning/10 text-warning border border-warning/20 text-xs font-bold uppercase">Mixed Context</span>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">
                    While the number is correct, it includes tax breaks which are not direct subsidies. The distinction is crucial for economic impact analysis.
                  </p>
                </div>
              </div>
              <div className="p-3 bg-card-dark-lighter/30 text-center">
                <button className="text-sm text-violet-400 font-medium hover:text-violet-300 flex items-center justify-center gap-1 w-full">
                  View all 7 claims
                  <span className="material-icons text-sm">expand_more</span>
                </button>
              </div>
            </div>

            {/* Source Credibility */}
            <div className="bg-card-dark rounded-xl border border-purple-800/30 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-white">Source Credibility</h3>
                <span className="bg-violet-500/10 text-violet-400 px-2 py-1 rounded text-xs font-semibold border border-violet-500/20">High Reliability</span>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-purple-900/40 flex items-center justify-center text-slate-400 font-bold text-xl border border-purple-800/30">DC</div>
                <div>
                  <div className="font-semibold text-white">The Daily Chronicle</div>
                  <div className="text-xs text-slate-500">Established 1998 • Tech &amp; Science Focus</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-2xl font-bold text-white">A-</div>
                  <div className="text-xs text-slate-500">Overall Grade</div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Factual History</span>
                    <span className="text-white font-medium">92%</span>
                  </div>
                  <div className="w-full bg-purple-900/30 rounded-full h-2">
                    <div className="bg-violet-500 h-2 rounded-full" style={{ width: "92%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Transparency</span>
                    <span className="text-white font-medium">88%</span>
                  </div>
                  <div className="w-full bg-purple-900/30 rounded-full h-2">
                    <div className="bg-violet-500/80 h-2 rounded-full" style={{ width: "88%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Bias Rating (Center-Left)</span>
                    <span className="text-white font-medium">Low Bias</span>
                  </div>
                  <div className="w-full bg-purple-900/30 rounded-full h-2 relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-500"></div>
                    <div className="absolute left-[45%] w-2 h-2 bg-pink-500 rounded-full top-0 shadow ring-2 ring-card-dark"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Related News */}
            <div className="bg-card-dark rounded-xl border border-purple-800/30 p-5">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span className="material-icons text-violet-400 text-sm">newspaper</span>
                Related Coverage
              </h3>
              <div className="space-y-4">
                <a className="group block" href="#">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded bg-purple-900/40 shrink-0 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-purple-900 to-slate-800"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-200 group-hover:text-violet-400 leading-snug mb-1 line-clamp-2">Renewables overtake coal in Q3 energy mix</h4>
                      <span className="text-xs text-slate-500">Reuters • 3h ago</span>
                    </div>
                  </div>
                </a>
                <a className="group block" href="#">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded bg-purple-900/40 shrink-0 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-violet-900 to-slate-800"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-200 group-hover:text-violet-400 leading-snug mb-1 line-clamp-2">IEA Report: What the numbers really mean</h4>
                      <span className="text-xs text-slate-500">AP News • 5h ago</span>
                    </div>
                  </div>
                </a>
                <a className="group block" href="#">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded bg-purple-900/40 shrink-0 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900 to-teal-800"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-200 group-hover:text-violet-400 leading-snug mb-1 line-clamp-2">Opinion: The hype cycle of energy transition</h4>
                      <span className="text-xs text-slate-500">Bloomberg • 1d ago</span>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Community Pulse */}
            <div className="bg-card-dark rounded-xl border border-purple-800/30 p-5">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span className="material-icons text-violet-400 text-sm">forum</span>
                Expert Discussion
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 shrink-0 flex items-center justify-center text-xs text-white font-bold">JD</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white">Dr. J. Doe</span>
                      <span className="text-[10px] bg-purple-900/40 px-1.5 py-0.5 rounded text-slate-500 border border-purple-800/30">Economist</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      The distinction regarding capacity vs. generation output is vital here. Good catch by the AI.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 shrink-0 flex items-center justify-center text-xs text-white font-bold">MS</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white">M. Smith</span>
                      <span className="text-[10px] bg-purple-900/40 px-1.5 py-0.5 rounded text-slate-500 border border-purple-800/30">Verified</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      I&apos;ve flagged the second claim for review. The coal data seems outdated by a quarter.
                    </p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 text-xs font-medium text-slate-500 hover:text-violet-400 border border-dashed border-purple-800/30 rounded hover:border-violet-500/30 transition-colors">
                Join the discussion
              </button>
            </div>

            {/* Ad / Promo Space */}
            <div className="rounded-xl overflow-hidden relative h-48 group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-700 to-purple-900"></div>
              <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center">
                <span className="material-icons text-white/50 text-4xl mb-2">verified_user</span>
                <h4 className="text-white font-bold text-lg mb-1">Truth Lens Pro</h4>
                <p className="text-white/80 text-xs mb-3">Get unlimited API access and deep-dive reports.</p>
                <span className="px-3 py-1.5 btn-cta text-xs font-bold rounded shadow">Upgrade Now</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="mt-12 border-t border-purple-900/30 bg-card-dark py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2024 Truth Lens. Industry-grade Verification Platform.</p>
        </div>
      </footer>
    </>
  );
}
