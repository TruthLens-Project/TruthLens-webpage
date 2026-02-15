import Link from "next/link";

const cards = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVEH6m5vvGXlaYnoEuqAS89Nx8hU-wLhiyolteVElK6sQ2nh3H4YheMrkUoYoLThjrVKn8WqtnOJnjV7oLtaC15MtbG9eQDqCKeRSZZEF8O4EKL88hxbUUk1Jbc2qm2eR8e7zwdhP8sRq0EC-t7EbaTIXRb8bXnthV1g0AkHoQzjOEXR1V87QQNLQNPx7qOGX40nXkenTQkWyI0I7Xq3I5o1PwGuwamuDFV4-84YFtbx0bVjIcroKylIOWujXbKK-gDF9zIEjWSGqm",
    badge: "FALSE", badgeColor: "bg-red-500", badgeIcon: "close",
    category: "Politics • US", categoryIcon: "public",
    title: "Claim: New tax bill imposes a 45% retroactive tax on all savings accounts.",
    desc: "Viral social media posts misrepresent a proposed amendment that only affects high-frequency trading accounts, not personal savings.",
    date: "Oct 24, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgeg-bEYLvoeUuJB9Ypp2IxP1ySwg4RjnOfKvlxhooIbTOKtxaZzOdC_ZKvIp9DDVBVR5LoGldqNCA6OVSbLffyMk6aG_ftA9Q5Eu9w0Mlxv-yTD4wqmnO3tpp8g3vDsLMwxj-oKGawsQEjv_pJTX5w6MK0bog7Q_XF7IyOrAjHYxtt4LCqe2EIr0pE2vAXGNk9Gy2cyzCzkSLmzkWAr5NawYu2PAP8lRU98Sc-KlGGU7nhShatz-gYCFGxhJDQwOdqhvb7KybaSz_",
    badge: "TRUE", badgeColor: "bg-green-500", badgeIcon: "check",
    category: "Science • Global", categoryIcon: "science",
    title: "Claim: NASA successfully extracted oxygen from Martian atmosphere.",
    desc: "The MOXIE experiment on the Perseverance rover has successfully generated breathable oxygen on Mars multiple times.",
    date: "Oct 22, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-3JNTfkQPpfymAElByxWqDa7oTt4JEbsxMufcElTbkf8S5S_h2mX3l2azQP06gj50xKiHVJfn9ok2LL5QKeQqGYTPnjAn8A-RJQ3kRbr7QU_1WX8FRgn__yW59g3f1psPnFhNQ4Z7Ph3MelJQADLiEoJ0_oS78iItcEMfSQRT-0M75lMq7MZySzkttBqcq3SfcZOf-ch1d_iqXtDYfihJi1PlSO048Ly_c60m-mTf7PjZxSSlQHGscHzARQa_ioo0Fxcoo7WFafg4",
    badge: "MIXED", badgeColor: "bg-orange-500", badgeIcon: "warning",
    category: "Tech • EU", categoryIcon: "devices",
    title: "Claim: AI models are now fully sentient and demanding rights.",
    desc: "While some researchers claim emerging behaviors, the consensus is that current LLMs simulate sentience but do not possess it.",
    date: "Oct 20, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSr1k6DPm-nJCWvfbV9rxLg2-Jzast8HED55cx7JeyO04YqIzC1onWPyX_H7WjovwV9mkIdWHKq1_lE1yr7rBb7iGpGn22GoMrzfuYQGnYd7cAYMmW2gpIsGoIbRCdrBQ0mNB94HCepP0n1RKHRB3raVtAKsfsGzcepRqmKO0lCVlEhcfbPWLkYKzJFJDgyLxgrTohYHttjOEM0az3ISnUDMXZP6yNtn8z1-aFQGstbrbBPoUB1UdnVW4AlS-ErEVJLq_3U8M6VkTa",
    badge: "SATIRE", badgeColor: "bg-purple-500", badgeIcon: "theater_comedy",
    category: "Econ • US", categoryIcon: "paid",
    title: "Claim: Federal Reserve to replace USD with Monopoly money.",
    desc: "This originated from a satirical finance blog. There are no plans to alter the currency to board game cash.",
    date: "Oct 18, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYQpj29yMjqdoZGyCJE3jN-0fS8aGprd7zyq4aAGStcDtpCJMyBqLHcPBww7i93vAdifTtctk4PPrWos4dRH9XOpre-jVRXKMwL17Yu-5xOgce0EkLJFn7FF4p1370JvUgnCSI1WtJdJUoFMLIgP1EkbHc7GnTYAMQE5PAmDtva29m9IdJlF54XNT8ezcrhWk_lQczlKhELu6U1xkv6-Yf4ax5A2yaIKmxLswIdCz2eGss0PcXcl-Fb13t2-ANhNmZzSBNAmYVUn9m",
    badge: "FALSE", badgeColor: "bg-red-500", badgeIcon: "close",
    category: "Health • Global", categoryIcon: "medical_services",
    title: "Claim: Drinking salt water cures common viral infections.",
    desc: "Drinking salt water is dangerous and causes dehydration. No medical evidence supports this claim.",
    date: "Oct 15, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2-38fS_BpN_lqYFwO1OZPeZgFuJJF4XJe-hXpF1dSKFVE4CXXayRpzL8cnZUUD5ftKy8krXO8v4DpxwMK1WRgky-Kq-dZjOL5ww7mnboS83mmXXtXxToAb30AVAdrnb18vCCbk1RCFczM2FiZ3L7Y0vVY7j-JzAMSQ8VQ-lXo566IvD5GMK7dYs7TOEKOIb_0XqSZnTIU4XpFq6JPo2wZ1aYPax4Inf2jpA-8uWM5I5NaZEHankcUWzlH_qKyQSHpgVFVSYQmuFQA",
    badge: "TRUE", badgeColor: "bg-green-500", badgeIcon: "check",
    category: "Tech • Asia", categoryIcon: "precision_manufacturing",
    title: "Claim: Semiconductor shortage easing as production ramps up.",
    desc: "Industry reports confirm supply chain constraints are lessening significantly in Q4 2023.",
    date: "Oct 14, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJOjuJETke61N3TYUvDDRa8V4pOvmnMlpPWyPH4wQJ0jrlkT4YLsWPpcD4aCrrHZJ6s43KcFvrhg3zcED3Qh-bBvpKZ-BR9FE1eN30RHRlKUp0cy3yPr-YE69U0AgfI8DqQOXHOUE_FVpq65CT_-vpPqYagBvLWIhzAkYzbVZHZaubuafqpgrm4hKCBeaIf-iVB-L9Qv5ORnJ2Z7v3jsR6RKf7gEOnLOjHLBqwEtYyu-rS785TWO8vh6DbdWhGQYKCOtwaanjxgcZx",
    badge: "MIXED", badgeColor: "bg-orange-500", badgeIcon: "warning",
    category: "Env • EU", categoryIcon: "eco",
    title: "Claim: Wind farms cause 50% of local bird deaths.",
    desc: "While turbines pose risks, domestic cats and windows cause significantly more bird fatalities annually. The 50% figure is exaggerated.",
    date: "Oct 12, 2023",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSqJzvZmWGgAlwezyMK5HaTQp7p9ZqwG7gtoLq7u4jQTul-8fRwjXi1f3pPPTrlntddIr7Rsii8H44_bBYLroLtk9epqG5nSgJZfRmtN3Rs75G31AY9q7wH7470c5LKu89G4QYVLQG89m2SuDbkwj_6vjh4UvzJviGRseF4Q6Ecuwc8Ku-HRYGBG2OrU_5e54ELO8_o2AlbiGpbm9LnF-S1-bUGMRMEkthP9EXJl2vdiLdYBjI_sheo9I479aeNpf7vg6CSIcuA743",
    badge: "FALSE", badgeColor: "bg-red-500", badgeIcon: "close",
    category: "Crypto • Global", categoryIcon: "currency_bitcoin",
    title: "Claim: Major country adopts Dogecoin as official currency.",
    desc: "No sovereign nation has adopted meme-coins as legal tender. The news originated from a deepfake video.",
    date: "Oct 10, 2023",
  },
];

export default function ExplorePage() {
  return (
    <>
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-surface-dark border-b border-purple-900/30 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white">
                  <span className="material-icons text-xl">policy</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">Truth<span className="text-violet-400">Lens</span></span>
              </Link>
              <nav className="hidden md:flex items-center gap-1">
                <a className="px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:bg-surface-lighter transition-colors" href="#">Politics</a>
                <a className="px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:bg-surface-lighter transition-colors" href="#">Health</a>
                <a className="px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:bg-surface-lighter transition-colors" href="#">Tech</a>
                <a className="px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:bg-surface-lighter transition-colors" href="#">Science</a>
                <a className="px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:bg-surface-lighter transition-colors" href="#">Economics</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block w-64 lg:w-80">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons text-slate-400 text-lg">search</span>
                </div>
                <input className="block w-full pl-10 pr-3 py-2 border border-purple-800/40 rounded-lg leading-5 bg-surface-lighter placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 sm:text-sm text-white transition-colors" placeholder="Search claims, articles, or topics..." type="text" />
              </div>
              <button className="flex items-center gap-2 p-1 rounded-full text-slate-400 hover:text-white transition-colors">
                <div className="h-8 w-8 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/30">
                  <span className="material-icons text-violet-400 text-sm">person</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="flex flex-1 max-w-screen-2xl mx-auto w-full">
        {/* Sidebar Filters */}
        <aside className="w-72 hidden lg:flex flex-col border-r border-purple-900/30 bg-surface-dark shrink-0 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
          <div className="p-6 space-y-8 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <span className="material-icons text-lg text-violet-400">filter_list</span>
                Filters
              </h3>
              <button className="text-xs font-medium text-violet-400 hover:text-violet-300">Reset All</button>
            </div>

            {/* Veracity Section */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Veracity Rating</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-purple-700 text-green-500 focus:ring-green-500 bg-surface-lighter" type="checkbox" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">True</span>
                  <span className="ml-auto text-xs text-slate-500 bg-surface-lighter px-2 py-0.5 rounded-full">124</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="rounded border-purple-700 text-red-500 focus:ring-red-500 bg-surface-lighter" type="checkbox" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">False</span>
                  <span className="ml-auto text-xs text-slate-500 bg-surface-lighter px-2 py-0.5 rounded-full">856</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-purple-700 text-orange-500 focus:ring-orange-500 bg-surface-lighter" type="checkbox" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Misleading/Mixed</span>
                  <span className="ml-auto text-xs text-slate-500 bg-surface-lighter px-2 py-0.5 rounded-full">430</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-purple-700 text-purple-500 focus:ring-purple-500 bg-surface-lighter" type="checkbox" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Satire</span>
                  <span className="ml-auto text-xs text-slate-500 bg-surface-lighter px-2 py-0.5 rounded-full">89</span>
                </label>
              </div>
            </div>

            <div className="h-px bg-purple-800/30"></div>

            {/* Region Section */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Region</h4>
              <select className="w-full bg-surface-lighter border border-purple-800/40 text-white text-sm rounded-lg focus:ring-violet-500 focus:border-violet-500 block p-2.5">
                <option>Global</option>
                <option value="NA">North America</option>
                <option value="EU">Europe</option>
                <option value="AS">Asia Pacific</option>
                <option value="SA">South America</option>
                <option value="AF">Africa</option>
              </select>
            </div>

            {/* Date Range */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Date Range</h4>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 text-xs text-slate-500">From</label>
                  <input className="bg-surface-lighter border border-purple-800/40 text-white text-xs rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2" type="date" />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-slate-500">To</label>
                  <input className="bg-surface-lighter border border-purple-800/40 text-white text-xs rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2" type="date" />
                </div>
              </div>
            </div>

            {/* Topics */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Specific Topics</h4>
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/20 text-violet-400 border border-violet-500/30 hover:bg-violet-500 hover:text-white transition-all">Climate</button>
                <button className="px-3 py-1 text-xs font-medium rounded-full bg-surface-lighter text-slate-400 border border-purple-800/40 hover:border-violet-500/30 hover:text-white transition-all">Election 2024</button>
                <button className="px-3 py-1 text-xs font-medium rounded-full bg-surface-lighter text-slate-400 border border-purple-800/40 hover:border-violet-500/30 hover:text-white transition-all">AI Safety</button>
                <button className="px-3 py-1 text-xs font-medium rounded-full bg-surface-lighter text-slate-400 border border-purple-800/40 hover:border-violet-500/30 hover:text-white transition-all">Crypto</button>
              </div>
            </div>
          </div>

          {/* Sticky Apply Button */}
          <div className="p-6 border-t border-purple-900/30 sticky bottom-0 bg-surface-dark">
            <button className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-lg shadow-violet-500/20 transition-all flex items-center justify-center gap-2">
              Apply Filters
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Recent Fact-Checks</h1>
              <p className="text-slate-400">Showing <span className="text-white font-medium">1-12</span> of <span className="text-white font-medium">2,450</span> verified claims.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400 whitespace-nowrap">Sort by:</span>
              <select className="bg-surface-dark border border-purple-800/40 text-white text-sm rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-40 p-2.5">
                <option>Newest First</option>
                <option>Oldest First</option>
                <option>Most Viewed</option>
                <option>Controversial</option>
              </select>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide mr-2">Active:</span>
            <div className="flex items-center gap-1 pl-2 pr-1 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
              False
              <button className="hover:text-white"><span className="material-icons text-sm">close</span></button>
            </div>
            <div className="flex items-center gap-1 pl-2 pr-1 py-1 rounded bg-purple-800/30 border border-purple-700/40 text-slate-300 text-xs font-medium">
              Topic: Politics
              <button className="hover:text-white"><span className="material-icons text-sm">close</span></button>
            </div>
            <button className="text-xs text-violet-400 hover:underline ml-2">Clear all</button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cards.map((card, i) => (
              <Link href="/verify" key={i}>
                <article className="glass-card rounded-xl overflow-hidden hover:shadow-xl hover:shadow-purple-900/40 transition-all duration-300 group flex flex-col h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={card.title} src={card.image} />
                    <div className="absolute top-3 right-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${card.badgeColor} text-white shadow-lg`}>
                        <span className="material-icons text-[14px]">{card.badgeIcon}</span> {card.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1">
                      <span className="material-icons text-[14px]">{card.categoryIcon}</span> {card.category}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-white leading-tight mb-2 group-hover:text-violet-400 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-2">{card.desc}</p>
                    <div className="mt-auto pt-4 border-t border-purple-800/20 flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <span className="material-icons text-[14px]">verified_user</span> Truth Lens
                      </span>
                      <span>{card.date}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center">
            <nav className="flex items-center gap-2">
              <button className="p-2 rounded-lg border border-purple-800/40 bg-surface-dark text-slate-500 hover:text-white transition-colors">
                <span className="material-icons text-lg">chevron_left</span>
              </button>
              <button className="px-4 py-2 rounded-lg border border-violet-500 bg-violet-600 text-white text-sm font-medium">1</button>
              <button className="px-4 py-2 rounded-lg border border-purple-800/40 bg-surface-dark text-slate-300 text-sm font-medium hover:bg-surface-lighter transition-colors">2</button>
              <button className="px-4 py-2 rounded-lg border border-purple-800/40 bg-surface-dark text-slate-300 text-sm font-medium hover:bg-surface-lighter transition-colors">3</button>
              <span className="text-slate-600 px-2">...</span>
              <button className="px-4 py-2 rounded-lg border border-purple-800/40 bg-surface-dark text-slate-300 text-sm font-medium hover:bg-surface-lighter transition-colors">12</button>
              <button className="p-2 rounded-lg border border-purple-800/40 bg-surface-dark text-slate-500 hover:text-white transition-colors">
                <span className="material-icons text-lg">chevron_right</span>
              </button>
            </nav>
          </div>
        </main>
      </div>
    </>
  );
}
