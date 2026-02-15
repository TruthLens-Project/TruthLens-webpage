import Link from "next/link";

export default function SubmitPage() {
  return (
    <>
      {/* Top Navigation */}
      <nav className="border-b border-purple-900/30 bg-surface-dark sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white font-bold">TL</div>
                <span className="font-semibold text-lg tracking-tight text-white">Truth Lens</span>
              </Link>
              <span className="ml-4 px-2 py-0.5 rounded text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20">ENTERPRISE</span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Dashboard</Link>
              <span className="text-sm font-medium text-white border-b-2 border-violet-500 pb-[1.35rem] pt-5">New Request</span>
              <Link href="/explore" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">History</Link>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 overflow-hidden ml-2 border border-purple-800/40">
                <img alt="User Avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtw3GGm_UPcAZgiQ8SSxKr-lUloTif-JGYqDMzzrHODOezNpDtJaM6of-n6ryBolSExuylPv4I2CNSRR_CjX__j7ISH_O6AYGB-tBs1wndBeiTNXzEMbKsA5dfVMAHRwdntc36rnSFC8v11WGLfQiDr-QLQaA0cSWkrYNaPYU6DAK8R9AOks86OiZQMgK6I1EekvL-E4rtFgatbqAYeGmk34a1KAyCZXGIRbpfkpHzVPP6ioYXJvupfKH5ao62AbrIQPSl7Cjy-ZSR" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col lg:flex-row max-w-7xl mx-auto w-full p-6 lg:p-8 gap-8">
        {/* Left Column: Form Steps */}
        <div className="flex-grow lg:w-2/3 space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Submit Verification Request</h1>
            <p className="text-slate-400 text-sm">Submit content for our AI-driven fact analysis engine. Results are typically ready within 30 minutes.</p>
          </div>

          {/* Stepper Progress */}
          <div className="flex items-center w-full mb-8">
            <div className="flex items-center relative">
              <div className="rounded-full h-8 w-8 border-2 border-violet-500 bg-violet-600 text-white flex items-center justify-center font-bold text-xs">1</div>
              <div className="absolute top-0 -ml-10 text-center mt-10 w-32 text-xs font-medium text-violet-400">Source Input</div>
            </div>
            <div className="flex-auto border-t-2 border-purple-800/40 mx-4"></div>
            <div className="flex items-center relative">
              <div className="rounded-full h-8 w-8 border-2 border-purple-800/40 text-slate-500 flex items-center justify-center font-bold text-xs">2</div>
              <div className="absolute top-0 -ml-10 text-center mt-10 w-32 text-xs font-medium text-slate-500">Context &amp; Priority</div>
            </div>
            <div className="flex-auto border-t-2 border-purple-800/40 mx-4"></div>
            <div className="flex items-center relative">
              <div className="rounded-full h-8 w-8 border-2 border-purple-800/40 text-slate-500 flex items-center justify-center font-bold text-xs">3</div>
              <div className="absolute top-0 -ml-10 text-center mt-10 w-32 text-xs font-medium text-slate-500">Review</div>
            </div>
          </div>

          {/* Step 1 Content: Input Source */}
          <div className="bg-surface-dark rounded-xl border border-purple-800/30 p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-white">
              <span className="material-icons text-violet-400 text-xl">input</span>
              Input Source
            </h2>
            {/* Tabs */}
            <div className="flex space-x-1 bg-surface-darker p-1 rounded-lg mb-6 w-full max-w-md">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-sm text-sm font-medium transition-all">
                <span className="material-icons text-sm">description</span> Text
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-slate-400 hover:text-white text-sm font-medium transition-all">
                <span className="material-icons text-sm">upload_file</span> File
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-slate-400 hover:text-white text-sm font-medium transition-all">
                <span className="material-icons text-sm">link</span> URL
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2" htmlFor="title">Claim Title</label>
                <input className="w-full bg-background-dark border border-purple-800/40 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all" id="title" placeholder="E.g., Statement on Renewable Energy Subsidies" type="text" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2" htmlFor="content">Content to Verify</label>
                <div className="relative">
                  <textarea className="w-full bg-background-dark border border-purple-800/40 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all resize-none" id="content" placeholder="Paste the article text, transcript, or claim details here..." rows={8}></textarea>
                  <div className="absolute bottom-3 right-3 text-xs text-slate-500">0 / 5000</div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Context & Priority */}
          <div className="bg-surface-dark rounded-xl border border-purple-800/30 p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-white">
              <span className="material-icons text-violet-400 text-xl">tune</span>
              Configuration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Context Category</label>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 rounded-full text-xs font-medium border border-violet-500 bg-violet-500/10 text-violet-400 transition-colors">Politics</button>
                  <button className="px-3 py-1.5 rounded-full text-xs font-medium border border-purple-800/40 text-slate-400 hover:border-violet-500/30 transition-colors">Finance</button>
                  <button className="px-3 py-1.5 rounded-full text-xs font-medium border border-purple-800/40 text-slate-400 hover:border-violet-500/30 transition-colors">Science</button>
                  <button className="px-3 py-1.5 rounded-full text-xs font-medium border border-purple-800/40 text-slate-400 hover:border-violet-500/30 transition-colors">Health</button>
                  <button className="px-3 py-1.5 rounded-full text-xs font-medium border border-purple-800/40 text-slate-400 hover:border-violet-500/30 transition-colors">+ Add</button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Priority Level</label>
                <div className="space-y-2">
                  <label className="flex items-center p-3 border border-purple-800/40 rounded-lg cursor-pointer hover:bg-surface-lighter transition-colors group">
                    <input className="h-4 w-4 text-violet-500 border-purple-700 focus:ring-violet-500 bg-transparent" name="priority" type="radio" />
                    <div className="ml-3 flex-1">
                      <div className="flex justify-between">
                        <span className="block text-sm font-medium text-white">Standard</span>
                        <span className="block text-xs text-slate-500">~30 mins</span>
                      </div>
                      <p className="text-xs text-slate-400">Regular queue processing.</p>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-violet-500/50 bg-violet-500/5 rounded-lg cursor-pointer transition-colors relative">
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">FAST</div>
                    <input defaultChecked className="h-4 w-4 text-violet-500 border-purple-700 focus:ring-violet-500 bg-transparent" name="priority" type="radio" />
                    <div className="ml-3 flex-1">
                      <div className="flex justify-between">
                        <span className="block text-sm font-medium text-white">Expedited</span>
                        <span className="block text-xs text-violet-400 font-bold">~5 mins</span>
                      </div>
                      <p className="text-xs text-slate-400">Priority AI processing &amp; manual check.</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex justify-end items-center gap-4 pt-4 pb-12">
            <button className="px-6 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Save Draft
            </button>
            <button className="px-6 py-2.5 rounded-lg text-sm font-bold btn-cta transform active:scale-95 flex items-center gap-2">
              Submit Request
              <span className="material-icons text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Right Column: Preview / Summary */}
        <div className="lg:w-1/3">
          <div className="sticky top-24 space-y-6">
            {/* Preview Card */}
            <div className="bg-surface-dark rounded-xl border border-purple-800/30 p-0 shadow-lg overflow-hidden">
              <div className="p-4 border-b border-purple-800/30 bg-surface-darker flex justify-between items-center">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Analysis Preview</h3>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
              </div>
              <div className="p-6 space-y-6">
                <div className="relative h-32 rounded-lg bg-gradient-to-br from-purple-900/40 to-surface-darker flex items-center justify-center overflow-hidden border border-purple-800/30">
                  <div className="text-center z-10">
                    <span className="material-icons text-4xl text-violet-500/40 mb-1">analytics</span>
                    <p className="text-xs text-slate-500">Waiting for input...</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Input Type</span>
                    <span className="font-medium text-white flex items-center gap-1"><span className="material-icons text-xs text-slate-400">description</span> Text</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Word Count</span>
                    <span className="font-medium text-white">0 words</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Category</span>
                    <span className="font-medium text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded text-xs border border-violet-500/20">Politics</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-t border-purple-800/30 pt-3">
                    <span className="text-slate-400">Est. Time</span>
                    <span className="font-bold text-white">~5 mins</span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-surface-darker border-t border-purple-800/30">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-500">Estimated Cost</span>
                  <span className="text-lg font-bold text-white">12 Credits</span>
                </div>
                <div className="w-full bg-purple-900/30 rounded-full h-1.5 mt-2">
                  <div className="bg-violet-500 h-1.5 rounded-full" style={{ width: "45%" }}></div>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 text-right">450 / 1000 Monthly Credits Used</p>
              </div>
            </div>

            {/* Helper Card */}
            <div className="bg-violet-500/5 rounded-xl border border-violet-500/10 p-4">
              <div className="flex gap-3">
                <span className="material-icons text-violet-400 text-xl mt-0.5">info</span>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Upload Guidelines</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Ensure documents are clear and legible. Supported formats: PDF, DOCX. Max file size 10MB per document.
                  </p>
                  <a className="text-xs text-violet-400 font-medium hover:underline mt-2 inline-block" href="#">View full documentation</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
