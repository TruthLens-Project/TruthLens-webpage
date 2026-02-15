"use client";

import Link from "next/link";
import { useState } from "react";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background-dark flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-surface-dark border-r border-slate-800 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center gap-2.5 px-6 border-b border-slate-800 shrink-0">
            <div className="bg-primary/10 p-1.5 rounded-lg">
              <span className="material-icons text-primary text-xl">policy</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Truth Lens</span>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <span className="block px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Main
            </span>
            <a href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium bg-primary/10 text-primary border border-primary/10">
              <span className="material-icons text-lg">dashboard</span>
              Dashboard
            </a>
            <Link href="/explore" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">explore</span>
              Explore
            </Link>
            <Link href="/verify" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">fact_check</span>
              Verify
            </Link>
            <Link href="/submit" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">add_circle_outline</span>
              Submit
            </Link>

            <span className="block px-3 mt-6 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Analytics
            </span>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">insights</span>
              Reports
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">history</span>
              History
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">bookmark_border</span>
              Saved
            </a>

            <span className="block px-3 mt-6 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Account
            </span>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">settings</span>
              Settings
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">code</span>
              API Keys
            </a>
          </nav>

          {/* Pro Upgrade Card */}
          <div className="p-4 mx-3 mb-4 rounded-xl bg-gradient-to-br from-primary/15 to-indigo-900/20 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-icons text-primary text-lg">auto_awesome</span>
              <span className="text-sm font-semibold text-white">Upgrade to Pro</span>
            </div>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">Unlock deep-dive reports, unlimited API calls, and priority analysis.</p>
            <button className="w-full bg-primary hover:bg-primary-dark text-white text-xs font-medium py-2 rounded-lg transition-colors">
              View Plans
            </button>
          </div>

          {/* User section at bottom */}
          <div className="px-4 py-3 border-t border-slate-800 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-primary/20">
              P
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Priyanshu</div>
              <div className="text-xs text-slate-500 truncate">Free Plan</div>
            </div>
            <Link href="/" className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-lg">logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-slate-800 bg-surface-dark/50 backdrop-blur-md sticky top-0 z-20 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors"
            >
              <span className="material-icons">menu</span>
            </button>
            <div className="relative hidden sm:block">
              <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg">search</span>
              <input
                type="text"
                placeholder="Search verifications, articles..."
                className="w-72 bg-surface-darker border border-slate-700/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-xl">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full ring-2 ring-surface-dark"></span>
            </button>
            <button className="sm:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-surface-lighter transition-colors">
              <span className="material-icons text-xl">search</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Good morning, Priyanshu 👋
            </h1>
            <p className="text-slate-400">Here&apos;s your verification activity overview.</p>
          </div>

          {/* Quick Action Bar */}
          <div className="mb-8 relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 via-indigo-500/10 to-primary/20 rounded-2xl blur opacity-40 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-surface-dark border border-slate-700/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <span className="material-icons text-slate-400 hidden sm:block">link</span>
              <input
                type="text"
                placeholder="Paste a URL or statement to verify..."
                className="flex-1 bg-transparent border-0 focus:ring-0 focus:outline-none text-white placeholder-slate-500 text-sm sm:text-base"
              />
              <Link
                href="/verify"
                className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-primary/20 hover:shadow-primary/30 whitespace-nowrap"
              >
                <span className="material-icons text-sm">auto_awesome</span>
                Analyze Now
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {/* Total Verifications */}
            <div className="bg-surface-dark border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <span className="material-icons text-primary text-xl">fact_check</span>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">1,247</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Total Verifications</div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="material-icons text-success text-sm">trending_up</span>
                  <span className="text-xs font-medium text-success">+12.5%</span>
                  <span className="text-xs text-slate-500 ml-1">vs last month</span>
                </div>
              </div>
            </div>

            {/* Accuracy Rate */}
            <div className="bg-surface-dark border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-success/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-success/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <span className="material-icons text-success text-xl">verified</span>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">94.8%</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Accuracy Rate</div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="material-icons text-success text-sm">trending_up</span>
                  <span className="text-xs font-medium text-success">+2.1%</span>
                  <span className="text-xs text-slate-500 ml-1">vs last month</span>
                </div>
              </div>
            </div>

            {/* Claims Debunked */}
            <div className="bg-surface-dark border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-danger/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-danger/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-danger/10 flex items-center justify-center">
                    <span className="material-icons text-danger text-xl">gpp_bad</span>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">389</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Claims Debunked</div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="material-icons text-danger text-sm">trending_down</span>
                  <span className="text-xs font-medium text-danger">-5.3%</span>
                  <span className="text-xs text-slate-500 ml-1">vs last month</span>
                </div>
              </div>
            </div>

            {/* API Calls */}
            <div className="bg-surface-dark border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-warning/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-warning/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                    <span className="material-icons text-warning text-xl">api</span>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">8,432</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">API Calls</div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="material-icons text-success text-sm">trending_up</span>
                  <span className="text-xs font-medium text-success">+28.7%</span>
                  <span className="text-xs text-slate-500 ml-1">vs last month</span>
                </div>
              </div>
            </div>
          </div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Verification Breakdown */}
            <div className="lg:col-span-2 bg-surface-dark border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-icons text-primary text-lg">pie_chart</span>
                  <h2 className="font-semibold text-white">Verification Breakdown</h2>
                </div>
                <select className="bg-surface-darker border border-slate-700 text-slate-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary">
                  <option>Last 30 days</option>
                  <option>Last 7 days</option>
                  <option>Last 90 days</option>
                </select>
              </div>
              <div className="p-6">
                {/* Horizontal bar chart */}
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-success"></span>
                        <span className="text-sm text-slate-300">Verified True</span>
                      </div>
                      <span className="text-sm font-semibold text-white">542 <span className="text-slate-500 font-normal">(43.4%)</span></span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3">
                      <div className="bg-gradient-to-r from-success to-emerald-400 h-3 rounded-full transition-all duration-1000" style={{ width: "43.4%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-danger"></span>
                        <span className="text-sm text-slate-300">Debunked / False</span>
                      </div>
                      <span className="text-sm font-semibold text-white">389 <span className="text-slate-500 font-normal">(31.2%)</span></span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3">
                      <div className="bg-gradient-to-r from-danger to-red-400 h-3 rounded-full transition-all duration-1000" style={{ width: "31.2%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-warning"></span>
                        <span className="text-sm text-slate-300">Mixed / Missing Context</span>
                      </div>
                      <span className="text-sm font-semibold text-white">218 <span className="text-slate-500 font-normal">(17.5%)</span></span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3">
                      <div className="bg-gradient-to-r from-warning to-amber-400 h-3 rounded-full transition-all duration-1000" style={{ width: "17.5%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                        <span className="text-sm text-slate-300">Satire / Unverifiable</span>
                      </div>
                      <span className="text-sm font-semibold text-white">98 <span className="text-slate-500 font-normal">(7.9%)</span></span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3">
                      <div className="bg-gradient-to-r from-purple-500 to-purple-400 h-3 rounded-full transition-all duration-1000" style={{ width: "7.9%" }}></div>
                    </div>
                  </div>
                </div>

                {/* Weekly mini-chart placeholder */}
                <div className="mt-8 pt-6 border-t border-slate-800">
                  <h3 className="text-sm font-medium text-slate-400 mb-4">Weekly Activity</h3>
                  <div className="flex items-end gap-2 h-24">
                    {[35, 52, 40, 65, 48, 72, 58, 80, 42, 68, 55, 90, 78, 62].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-primary/20 hover:bg-primary/40 rounded-t transition-colors cursor-pointer relative group/bar"
                        style={{ height: `${h}%` }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-darker text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">
                          {Math.round(h * 0.8)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] text-slate-600">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-surface-dark border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex items-center gap-2">
                <span className="material-icons text-primary text-lg">trending_up</span>
                <h2 className="font-semibold text-white">Trending Topics</h2>
              </div>
              <div className="divide-y divide-slate-800">
                {[
                  { topic: "AI Regulation", count: "2.4K checks", change: "+340%", icon: "smart_toy", color: "text-purple-400", bgColor: "bg-purple-500/10" },
                  { topic: "Climate Policy", count: "1.8K checks", change: "+128%", icon: "eco", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
                  { topic: "Election 2024", count: "3.1K checks", change: "+89%", icon: "ballot", color: "text-blue-400", bgColor: "bg-blue-500/10" },
                  { topic: "Health Claims", count: "1.2K checks", change: "+56%", icon: "medical_services", color: "text-red-400", bgColor: "bg-red-500/10" },
                  { topic: "Crypto Markets", count: "980 checks", change: "+42%", icon: "currency_bitcoin", color: "text-amber-400", bgColor: "bg-amber-500/10" },
                  { topic: "Space Tech", count: "750 checks", change: "+31%", icon: "rocket_launch", color: "text-cyan-400", bgColor: "bg-cyan-500/10" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-surface-lighter transition-colors group"
                  >
                    <div className={`w-9 h-9 rounded-lg ${item.bgColor} flex items-center justify-center shrink-0`}>
                      <span className={`material-icons text-lg ${item.color}`}>{item.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white group-hover:text-primary transition-colors truncate">{item.topic}</div>
                      <div className="text-xs text-slate-500">{item.count}</div>
                    </div>
                    <span className="text-xs font-semibold text-success whitespace-nowrap">{item.change}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Verifications */}
          <div className="bg-surface-dark border border-slate-800 rounded-xl overflow-hidden mb-8">
            <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="material-icons text-primary text-lg">history</span>
                <h2 className="font-semibold text-white">Recent Verifications</h2>
              </div>
              <Link href="/explore" className="text-sm text-primary hover:text-primary-dark font-medium transition-colors flex items-center gap-1">
                View all <span className="material-icons text-sm">arrow_forward</span>
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-800 text-left">
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Claim</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Verdict</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Score</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {[
                    {
                      claim: "New vaccine shows 98% efficacy against variant",
                      source: "healthnews.com",
                      verdict: "Verified",
                      verdictColor: "bg-success/10 text-success border-success/20",
                      score: 96,
                      scoreColor: "text-success",
                      date: "2 hours ago",
                    },
                    {
                      claim: "Tech giant announces layoffs of 50,000 employees",
                      source: "twitter.com",
                      verdict: "Misleading",
                      verdictColor: "bg-warning/10 text-warning border-warning/20",
                      score: 45,
                      scoreColor: "text-warning",
                      date: "5 hours ago",
                    },
                    {
                      claim: "Government bans all cryptocurrency trading",
                      source: "cryptodaily.io",
                      verdict: "False",
                      verdictColor: "bg-danger/10 text-danger border-danger/20",
                      score: 12,
                      scoreColor: "text-danger",
                      date: "8 hours ago",
                    },
                    {
                      claim: "ISS confirms commercial module docking success",
                      source: "nasa.gov",
                      verdict: "Verified",
                      verdictColor: "bg-success/10 text-success border-success/20",
                      score: 99,
                      scoreColor: "text-success",
                      date: "1 day ago",
                    },
                    {
                      claim: "Study links social media usage to decreased attention",
                      source: "nature.com",
                      verdict: "Verified",
                      verdictColor: "bg-success/10 text-success border-success/20",
                      score: 88,
                      scoreColor: "text-success",
                      date: "1 day ago",
                    },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-surface-lighter/30 transition-colors cursor-pointer group">
                      <td className="px-5 py-4">
                        <span className="text-sm text-white group-hover:text-primary transition-colors line-clamp-1">{row.claim}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <span className="material-icons text-slate-500 text-sm">link</span>
                          <span className="text-xs text-slate-400">{row.source}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${row.verdictColor}`}>
                          {row.verdict}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-sm font-bold ${row.scoreColor}`}>{row.score}/100</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs text-slate-500">{row.date}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Row - Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/submit" className="group bg-surface-dark border border-slate-800 rounded-xl p-5 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-icons text-primary">add_circle</span>
                </div>
                <h3 className="font-semibold text-white group-hover:text-primary transition-colors">Submit Claim</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">Send a new article or statement for AI verification and fact-checking.</p>
            </Link>

            <a href="#" className="group bg-surface-dark border border-slate-800 rounded-xl p-5 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                  <span className="material-icons text-indigo-400">extension</span>
                </div>
                <h3 className="font-semibold text-white group-hover:text-primary transition-colors">Browser Extension</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">Install our extension to fact-check content while you browse the web.</p>
            </a>

            <a href="#" className="group bg-surface-dark border border-slate-800 rounded-xl p-5 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                  <span className="material-icons text-emerald-400">code</span>
                </div>
                <h3 className="font-semibold text-white group-hover:text-primary transition-colors">API Documentation</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">Integrate Truth Lens verification directly into your platform via our API.</p>
            </a>
          </div>
        </main>
      </div>
    </div>
  );
}
