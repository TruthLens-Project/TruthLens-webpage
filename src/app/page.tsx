import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-purple-900/30 bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="bg-violet-500/10 p-1.5 rounded-lg border border-violet-500/20">
                <span className="material-icons text-violet-400 text-xl">policy</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Truth Lens</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a className="text-sm font-medium text-slate-300 hover:text-violet-400 transition-colors" href="#features">Features</a>
              <a className="text-sm font-medium text-slate-300 hover:text-violet-400 transition-colors" href="#how-it-works">How it works</a>
              <a className="text-sm font-medium text-slate-300 hover:text-violet-400 transition-colors" href="#api">API</a>
              <a className="text-sm font-medium text-slate-300 hover:text-violet-400 transition-colors" href="#testimonials">Testimonials</a>
            </div>
            <div className="flex items-center space-x-4">
              <Link className="hidden sm:block text-sm font-medium text-slate-300 hover:text-white transition-colors" href="/auth">Log in</Link>
              <Link className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30" href="/auth?mode=signup">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-violet-600/10 rounded-full blur-[100px] -z-10 pointer-events-none opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-900/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 -z-10 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)", backgroundSize: "60px 60px" }}></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-dark border border-purple-800/50 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-violet-500 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-500 opacity-75"></span>
            </span>
            <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">Live Verification Engine v2.0</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Verify the World&apos;s <br />
            <span className="bg-gradient-to-r from-pink-500 via-violet-400 to-purple-400 gradient-text text-transparent">
              Information
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            The standard for digital truth. Instantly verify articles, statements, and media with enterprise-grade accuracy powered by neural analysis.
          </p>

          {/* Search Component */}
          <div className="max-w-2xl mx-auto relative group mb-6">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-violet-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-surface-dark p-2 rounded-xl border border-purple-800/40 shadow-2xl search-glow flex items-center transition-all">
              <span className="material-icons text-slate-400 pl-3">link</span>
              <input
                className="w-full bg-transparent border-0 focus:ring-0 focus:outline-none text-white placeholder-slate-500 h-12 text-lg px-3"
                placeholder="Paste a link or statement to verify..."
                type="text"
              />
              <Link href="/verify" className="btn-cta px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 whitespace-nowrap">
                <span className="material-icons text-sm">auto_awesome</span>
                Analyze
              </Link>
            </div>
          </div>

          {/* Quick example chips */}
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            <span className="text-xs text-slate-500">Try:</span>
            <button className="px-3 py-1 rounded-full text-xs text-slate-400 bg-surface-dark border border-purple-800/30 hover:border-violet-500/30 hover:text-violet-400 transition-all">&quot;Vaccine 98% effective&quot;</button>
            <button className="px-3 py-1 rounded-full text-xs text-slate-400 bg-surface-dark border border-purple-800/30 hover:border-violet-500/30 hover:text-violet-400 transition-all">news-source.com/article</button>
            <button className="px-3 py-1 rounded-full text-xs text-slate-400 bg-surface-dark border border-purple-800/30 hover:border-violet-500/30 hover:text-violet-400 transition-all">&quot;AI is sentient&quot;</button>
          </div>

          {/* Trust Badges */}
          <div className="border-t border-slate-200/10 pt-8">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">Trusted by modern newsrooms</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <img alt="Bloomberg Logo" className="h-6 md:h-7 object-contain brightness-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJZhvDg8gz9S2ELASThp6VwrAkPqOyIk6e0yaL9o0g_Qj2trUSxx2l6Sr451kvj0jgJNmhOMcz3lf1e0SepVDrtaU7EOgbf1PjaApIfw1TzLyDwZEJwbyO_dFhI0SkfscFLxCpehPNy8qQm-nxga8f_C0PJhQhz7P4n_oP4bPB_88yh9H_OBkF0NFA0SSn9L23OBRFCjoop6KeycreQu3tm0tqsea0qihQjo9P0sSWVcqj3-oZn3obhwDhGh4Dmyakhj8RdwrG8uvw" />
              <img alt="Reuters Logo" className="h-6 md:h-7 object-contain brightness-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrCFk709qironl70SQVXvuvZ3cz_UrlsTvyUgzFa91pin8Ge0Cj1BDfAjLMCqvztchhO2Uyy3wg6ANXGG5GKRUA2GrciPik8_LhAF4Q-AwBybS_DVTMSCE1I45pQraLMMnLDQWJ5bjy_a8JJb3zW1oySIbxAcoq8Bpdot5Utnr1hVLo5iXjI2x1tMCDTI9bMfzW6-tVRxGVnScRpTuWm1GUuoDTXVWr8ubTL1_xfJ0C3HiJr6E4j-fNlEe4-zg6upPEp3u8MwfGsNz" />
              <img alt="AFP Logo" className="h-6 md:h-7 object-contain brightness-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOAqDN31nR1YwzIXdvXPu7_3jFKiqPV6N75rna9Gl9DAauGHXZHHAWyLsDM1Vo4NlxAmd0XeFtC5vYY_DXjApm_GVGaYEGBRJey0HpFz_-h0fq72PL9XtYxA1_k4WashSOcvPNfIok0WafxazdRQonguV51fL5HaKbhGkdM6OzUoNKhLn8nM18sjAvL7rfEsNn-8e__GmLLY9ipr6bdpuslmzYVO8aY_szyK2e_KecOO2Ibv0n4SPC0fW-tkItICxqiVtTEsXI2l89" />
              <img alt="AP Logo" className="h-6 md:h-7 object-contain brightness-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTCGTC1hFu_IxgX2XE3fU6EqDfdk4k68WjKUemZudDOytGWsj_6MeP7KenwZ210la16JqlFk3r7ls1VDqKP3UwWNjJex933BtAZ8vwWFQ9Ih5UMg2rvDwZ8QjVYJ7Zr8e1w1hRZA3FMtd68z2GD7ZnNfTzgLQHQw2_yP7lOpYSyhhqaHycD0fOzgoKkARSugsisEwWuu1MzCGl4NrgtZTOffdTiYNo9S9AUZMo3od0Qi9MIwyn-TF58-laU2ShYhGRJHRcBEEhqquy" />
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Ticker Bar */}
      <section className="py-6 bg-surface-darker border-y border-purple-900/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 via-transparent to-pink-500/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-purple-800/30">
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">2.4M+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Claims Verified</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">99.2%</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Accuracy Rate</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">40+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Databases Connected</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">&lt;3s</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Avg. Analysis Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-background-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
              <span className="material-icons text-violet-400 text-sm">star</span>
              <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Core Features</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything you need to fight misinformation</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Powerful tools designed for journalists, researchers, and anyone committed to truth.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card rounded-2xl p-7 hover:border-violet-500/30 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-violet-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-5 group-hover:bg-violet-500/20 transition-colors">
                  <span className="material-icons text-violet-400 text-2xl">psychology</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">AI-Powered Analysis</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Our proprietary neural engine dissects claims using NLP, semantic analysis, and cross-referencing against trusted global databases.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="glass-card rounded-2xl p-7 hover:border-emerald-500/30 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 transition-colors">
                  <span className="material-icons text-emerald-400 text-2xl">speed</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Real-Time Verification</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Get instant truth scores in under 3 seconds. Our system processes thousands of data points concurrently for rapid results.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="glass-card rounded-2xl p-7 hover:border-amber-500/30 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-amber-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition-colors">
                  <span className="material-icons text-amber-400 text-2xl">source</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Source Credibility</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Every verdict comes with a full credibility report of the source, including bias rating, historical accuracy, and ownership data.</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="glass-card rounded-2xl p-7 hover:border-pink-500/30 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-pink-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-5 group-hover:bg-pink-500/20 transition-colors">
                  <span className="material-icons text-pink-400 text-2xl">extension</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Browser Extension</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Fact-check while you browse. Our Chrome and Firefox extension highlights suspicious claims right on the page you&apos;re reading.</p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="glass-card rounded-2xl p-7 hover:border-cyan-500/30 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <span className="material-icons text-cyan-400 text-2xl">api</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Developer API</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Integrate fact-checking into any platform with our RESTful API. Handle 10K+ requests/min with 99.9% uptime SLA.</p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="glass-card rounded-2xl p-7 hover:border-rose-500/30 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-rose-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-5 group-hover:bg-rose-500/20 transition-colors">
                  <span className="material-icons text-rose-400 text-2xl">analytics</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Trend Detection</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Track misinformation campaigns as they spread. Our dashboard shows real-time heatmaps and viral trajectory of false claims.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-surface-darker border-y border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
              <span className="material-icons text-violet-400 text-sm">timeline</span>
              <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Simple Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How Truth Lens Works</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Three steps to uncover the truth behind any claim.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-14 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-slate-200/0 via-purple-700/50 to-slate-200/0 z-0 border-t border-dashed border-purple-700/40"></div>

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-28 h-28 bg-surface-dark rounded-2xl border border-purple-800/40 flex flex-col items-center justify-center mb-6 shadow-lg group-hover:border-violet-500/50 transition-colors duration-300 relative">
                <span className="absolute -top-3 -right-3 w-7 h-7 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-violet-500/30">1</span>
                <span className="material-icons text-4xl text-violet-400">content_paste</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Input Source</h3>
              <p className="text-slate-400 text-sm leading-relaxed px-4">Paste a URL, tweet link, or copy a paragraph of text directly into the analyzer. We accept any format.</p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-28 h-28 bg-surface-dark rounded-2xl border border-purple-800/40 flex flex-col items-center justify-center mb-6 shadow-lg group-hover:border-violet-500/50 transition-colors duration-300 relative">
                <span className="absolute -top-3 -right-3 w-7 h-7 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-violet-500/30">2</span>
                <span className="material-icons text-4xl text-violet-400 animate-pulse">radar</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">AI Cross-Reference</h3>
              <p className="text-slate-400 text-sm leading-relaxed px-4">Our engine scans thousands of trusted global sources, scientific journals, and factual databases in milliseconds.</p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-28 h-28 bg-surface-dark rounded-2xl border border-purple-800/40 flex flex-col items-center justify-center mb-6 shadow-lg group-hover:border-violet-500/50 transition-colors duration-300 relative">
                <span className="absolute -top-3 -right-3 w-7 h-7 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-violet-500/30">3</span>
                <span className="material-icons text-4xl text-violet-400">verified_user</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Detailed Verdict</h3>
              <p className="text-slate-400 text-sm leading-relaxed px-4">Receive a comprehensive Truth Score with context report, bias analysis, and source citations you can trust.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Verifications Section */}
      <section className="py-24 bg-background-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
                <span className="material-icons text-violet-400 text-sm">trending_up</span>
                <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Live Feed</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Trending Verifications</h2>
              <p className="text-slate-400">Recent high-impact claims analyzed by our system.</p>
            </div>
            <Link href="/explore" className="hidden sm:flex items-center text-violet-400 hover:text-violet-300 font-medium transition-colors">
              View Archive <span className="material-icons text-sm ml-1">arrow_forward</span>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Verified (True) */}
            <article className="glass-card rounded-xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="relative h-48 overflow-hidden">
                <img alt="Space rocket launch pad" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsuKoT3S-b6WjUpkTQRqNZJUGmUsxVI8vxjRQUwauszT3-cCpgbIZK5iixZbTpIYRF13XCEKjRwN50mDJsIQuNugxbop6be3KZjJZdWifRbb8sSopQIERqQ8OtBUetwipG2Myhk-CoIB9stxBKfYghaJXkqpQxHnd3UTF1iirg-4pSJWHEa9ZENejuH9zfaITiel2XqrjdmNLQtwMRdhy44VkaeRVTG69_dT4qC9b2SBGeb8D_XiwIEh4dE_D9UaL87D-4Nfq9Exdb" />
                <div className="absolute top-4 right-4 bg-success/10 backdrop-blur-md border border-success/20 text-success px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm flex items-center gap-1">
                  <span className="material-icons text-[14px]">check_circle</span> 98% True
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-surface-dark to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                  <span className="text-xs font-medium text-slate-400 uppercase">Science • 2h ago</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 leading-snug group-hover:text-violet-400 transition-colors">
                  International Space Station confirms successful docking of commercial supply module
                </h3>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-800/20">
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-slate-500 text-sm">link</span>
                    <span className="text-xs text-slate-500">nasa.gov</span>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">12 Sources</span>
                </div>
              </div>
            </article>

            {/* Card 2: Debunked (False) */}
            <article className="glass-card rounded-xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="relative h-48 overflow-hidden">
                <img alt="Abstract digital network" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5B9255GC4jEpRBMABz2Jply_DUjXstF9PT5Cw2u2VeZaBbnwTF9pNjhnTh4LdQrcZBWDCDr22Hw446iKLoOKLiNWvkX-9Ed9kyVhvFqYn2nK9RXkkePcorbrz0woASTzom0Dqt614Kc62RoaL3TfP6qDkd3hY8fLAjqNxYXzSSxRaw5cbeEUtjK07HDIgY32PRNaED77ouQk40XM3HpXP-XAi5Vw-44mS312ELK0KQD09gGMyeQvHfbkilgW8O-vuq81--rFznev5" />
                <div className="absolute top-4 right-4 bg-danger/10 backdrop-blur-md border border-danger/20 text-danger px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm flex items-center gap-1">
                  <span className="material-icons text-[14px]">cancel</span> Debunked
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-surface-dark to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                  <span className="text-xs font-medium text-slate-400 uppercase">Social Media • 5h ago</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 leading-snug group-hover:text-violet-400 transition-colors">
                  Viral video claiming tap water in major city has turned fluorescent blue
                </h3>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-800/20">
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-slate-500 text-sm">link</span>
                    <span className="text-xs text-slate-500">twitter.com</span>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">Edited Footage</span>
                </div>
              </div>
            </article>

            {/* Card 3: Mixed/Ambiguous */}
            <article className="glass-card rounded-xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="relative h-48 overflow-hidden">
                <img alt="Financial charts and stock market data" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkxBX_6aWSKPaguorFQbtO7znGC3wn-hLmfvOKFK8DZ8bgrkFQCMaf7OiMH-4JfqgKgJyoejxojFyjxKJpov5uVUHSaGjF0au-prcs6Rus-UisTHMKgoe3ujKdIuD78TEL7AKszLot-lBtAMSKkGkpxZXXjwu4tPkd7XFUFA8dtBgkzu_Gb2Vgg45ekF5HUixxocd94lllonuJaBiRnEJib9ovErinjKmDpW0lJtVgjc8LJ9Arxb0TXcNwuOHerAgzBY0M4iYT6xHn" />
                <div className="absolute top-4 right-4 bg-warning/10 backdrop-blur-md border border-warning/20 text-warning px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm flex items-center gap-1">
                  <span className="material-icons text-[14px]">warning</span> Missing Context
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-surface-dark to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                  <span className="text-xs font-medium text-slate-400 uppercase">Economy • 8h ago</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 leading-snug group-hover:text-violet-400 transition-colors">
                  New report suggests Q4 inflation rates will drop by historic margins
                </h3>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-800/20">
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-slate-500 text-sm">link</span>
                    <span className="text-xs text-slate-500">finance-daily.com</span>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">Partial Data</span>
                </div>
              </div>
            </article>
          </div>

          {/* Mobile CTA */}
          <div className="mt-8 text-center sm:hidden">
            <Link href="/explore" className="text-violet-400 hover:text-violet-300 font-medium transition-colors text-sm inline-flex items-center gap-1">
              View All Verifications <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-surface-darker border-y border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
              <span className="material-icons text-violet-400 text-sm">groups</span>
              <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Testimonials</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trusted by professionals worldwide</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">From newsrooms to research labs, see why fact-checkers love Truth Lens.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Testimonial 1 */}
            <div className="glass-card rounded-2xl p-7 hover:border-violet-500/20 transition-colors relative">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-icons text-amber-400 text-sm">star</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                &ldquo;Truth Lens has completely transformed our fact-checking workflow. What used to take our team hours now takes seconds. The source credibility reports are incredibly detailed.&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-purple-800/20">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                  SJ
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Sarah Johnson</div>
                  <div className="text-xs text-slate-500">Editor-in-Chief, Global News Network</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="glass-card rounded-2xl p-7 hover:border-violet-500/20 transition-colors relative">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-icons text-amber-400 text-sm">star</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                &ldquo;The API integration was seamless. We now automatically flag suspicious content on our platform before it goes viral. Cut misinformation spread by 73% in the first month.&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-purple-800/20">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                  MK
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Michael Kim</div>
                  <div className="text-xs text-slate-500">CTO, SocialShield Inc.</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="glass-card rounded-2xl p-7 hover:border-violet-500/20 transition-colors relative">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-icons text-amber-400 text-sm">star</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                &ldquo;As a researcher, I need precision. Truth Lens delivers. The nuance analysis catches things that human fact-checkers miss — like subtle data misrepresentation in scientific claims.&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-purple-800/20">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                  DR
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Dr. Priya Rao</div>
                  <div className="text-xs text-slate-500">Research Lead, Oxford Internet Inst.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* API CTA Section */}
      <section id="api" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-background-dark"></div>
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-3xl p-1 md:p-1.5 bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 shadow-2xl">
            <div className="bg-surface-darker rounded-[1.3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="lg:w-1/2 z-10">
                <div className="inline-block px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-bold uppercase tracking-wider mb-4">
                  For Developers
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Build trust directly into your platform</h2>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  Integrate the Truth Lens API to automatically flag misinformation in user-generated content, comments, and news feeds. Enterprise-grade reliability.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a className="btn-cta px-6 py-3.5 rounded-lg font-medium text-center flex items-center justify-center gap-2" href="#">
                    Get API Keys <span className="material-icons text-sm">arrow_forward</span>
                  </a>
                  <a className="bg-transparent border border-slate-600 hover:border-slate-400 text-white px-6 py-3.5 rounded-lg font-medium transition-all text-center" href="#">
                    Read Documentation
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2 w-full z-10">
                <div className="bg-[#0d0816] rounded-xl shadow-2xl border border-purple-800/30 overflow-hidden font-mono text-sm relative group">
                  <div className="bg-[#150d22] px-4 py-3 border-b border-purple-800/30 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    <div className="ml-auto text-xs text-slate-500">POST /v1/verify</div>
                  </div>
                  <div className="p-6 text-slate-300 overflow-x-auto">
                    <pre className="whitespace-pre"><span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> truthLens.<span className="text-violet-400">verify</span>({`{`}{"\n"}  url: <span className="text-green-400">&quot;https://news-source.com/article/123&quot;</span>,{"\n"}  depth: <span className="text-orange-400">&quot;deep_scan&quot;</span>{"\n"}{`}`});{"\n"}{"\n"}<span className="text-slate-500">// Response</span>{"\n"}{`{`}{"\n"}  <span className="text-violet-300">&quot;truth_score&quot;</span>: <span className="text-green-400">0.98</span>,{"\n"}  <span className="text-violet-300">&quot;verdict&quot;</span>: <span className="text-green-400">&quot;verified&quot;</span>,{"\n"}  <span className="text-violet-300">&quot;sources_checked&quot;</span>: <span className="text-orange-400">42</span>,{"\n"}  <span className="text-violet-300">&quot;flagged_content&quot;</span>: <span className="text-purple-400">null</span>{"\n"}{`}`}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-background-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/8 rounded-full blur-[120px] pointer-events-none"></div>
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to verify the truth?</h2>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
            Join 50,000+ journalists, researchers, and organizations already using Truth Lens to fight misinformation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/auth?mode=signup"
              className="btn-cta px-8 py-4 rounded-xl font-medium text-center flex items-center justify-center gap-2 text-lg"
            >
              Get Started Free
              <span className="material-icons">arrow_forward</span>
            </Link>
            <Link
              href="/explore"
              className="bg-transparent border border-purple-700/50 hover:border-purple-500/50 text-white px-8 py-4 rounded-xl font-medium transition-all text-center text-lg"
            >
              Explore Fact-Checks
            </Link>
          </div>
          <p className="text-xs text-slate-600 mt-6">No credit card required • Free plan available • Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-darker border-t border-purple-900/30 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-violet-500/10 p-1.5 rounded-lg border border-violet-500/20">
                  <span className="material-icons text-violet-400 text-xl">policy</span>
                </div>
                <span className="font-bold text-xl tracking-tight text-white">Truth Lens</span>
              </div>
              <p className="text-slate-500 text-sm mb-6 max-w-xs">Restoring trust in the digital age through transparency and AI-driven verification.</p>
              <div className="flex gap-4">
                <a className="w-9 h-9 rounded-lg bg-surface-dark border border-purple-800/30 flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500/30 transition-all" href="#">
                  <i className="material-icons text-lg">facebook</i>
                </a>
                <a className="w-9 h-9 rounded-lg bg-surface-dark border border-purple-800/30 flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500/30 transition-all" href="#">
                  <i className="material-icons text-lg">rss_feed</i>
                </a>
                <a className="w-9 h-9 rounded-lg bg-surface-dark border border-purple-800/30 flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500/30 transition-all" href="#">
                  <i className="material-icons text-lg">alternate_email</i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Platform</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><a className="hover:text-violet-400 transition-colors" href="#">Live Verification</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Browser Extension</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Developers / API</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><a className="hover:text-violet-400 transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Methodology</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Careers</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Legal</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><a className="hover:text-violet-400 transition-colors" href="#">Privacy Policy</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Terms of Service</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Cookie Policy</a></li>
                <li><a className="hover:text-violet-400 transition-colors" href="#">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-purple-900/30 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>© 2024 Truth Lens Inc. All rights reserved.</p>
            <div className="flex items-center gap-2 mt-4 md:mt-0">
              <span className="w-2 h-2 rounded-full bg-success"></span>
              <span>All Systems Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
