"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function AuthContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(mode === "signup");
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-background-dark overflow-hidden relative">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-violet-600/15 to-purple-600/10 blur-[80px] animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-pink-500/10 to-violet-500/8 blur-[80px] animate-[float_10s_ease-in-out_infinite_2s]"></div>
        <div className="absolute top-[40%] left-[30%] w-[250px] h-[250px] rounded-full bg-gradient-to-r from-purple-600/8 to-pink-600/5 blur-[60px] animate-[float_12s_ease-in-out_infinite_4s]"></div>
      </div>

      {/* Left Panel: Branding */}
      <div className="hidden lg:flex lg:w-[55%] flex-col justify-between items-center p-12 relative z-10">
        {/* Logo */}
        <div className="self-start">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow">
              <span className="material-icons text-white text-2xl">policy</span>
            </div>
            <span className="font-bold text-2xl tracking-tight text-white">
              Truth<span className="text-violet-400">Lens</span>
            </span>
          </Link>
        </div>

        {/* Center Content */}
        <div className="max-w-md text-center flex flex-col items-center">
          <div className="mb-8 relative">
            <div className="absolute -inset-4 bg-violet-500/10 rounded-full blur-2xl"></div>
            <span className="material-icons text-7xl text-violet-400 relative z-10 opacity-80">verified_user</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Your Gateway to{" "}
            <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-purple-400 gradient-text text-transparent">
              Verified Truth
            </span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Join the network of professionals using AI-powered verification to combat misinformation every day.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 w-full">
            <div className="text-center p-4 rounded-xl bg-surface-dark/50 backdrop-blur-sm border border-purple-800/30">
              <div className="text-2xl font-bold text-white">2.4M+</div>
              <div className="text-xs text-slate-500 mt-1">Claims Verified</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-dark/50 backdrop-blur-sm border border-purple-800/30">
              <div className="text-2xl font-bold text-white">99.2%</div>
              <div className="text-xs text-slate-500 mt-1">Accuracy</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-dark/50 backdrop-blur-sm border border-purple-800/30">
              <div className="text-2xl font-bold text-white">50K+</div>
              <div className="text-xs text-slate-500 mt-1">Active Users</div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mt-10 bg-surface-dark/40 backdrop-blur-sm border border-purple-800/30 rounded-xl p-6 text-left">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-icons text-amber-400 text-sm">star</span>
              ))}
            </div>
            <p className="text-sm text-slate-300 italic leading-relaxed">
              &ldquo;Truth Lens has become an indispensable tool in our newsroom. The AI analysis is remarkably accurate and saves us countless hours.&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">R</div>
              <div>
                <div className="text-sm font-semibold text-white">Rachel M.</div>
                <div className="text-xs text-slate-500">Senior Reporter, WSJ</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="self-start text-xs text-slate-600">
          © 2024 Truth Lens Inc.
        </div>
      </div>

      {/* Right Panel: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <div
          className={`w-full max-w-md transition-all duration-500 ${
            mounted
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2"
          }`}
        >
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <span className="material-icons text-white text-xl">policy</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Truth<span className="text-violet-400">Lens</span>
              </span>
            </Link>
          </div>

          {/* Auth Card */}
          <div className="relative bg-surface-dark/80 backdrop-blur-xl border border-purple-800/40 rounded-2xl p-8 sm:p-10 shadow-2xl">
            {/* Subtle glow on card */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/10 via-transparent to-pink-500/5 pointer-events-none"></div>

            <div className="relative z-10">
              {/* Tab Toggle */}
              <div className="flex bg-surface-darker rounded-xl p-1 mb-8 border border-purple-800/30">
                <button
                  onClick={() => setIsSignUp(false)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    !isSignUp
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignUp(true)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isSignUp
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form */}
              <form className="space-y-5" onSubmit={handleSubmit}>
                {isSignUp && (
                  <div
                    className="animate-[fadeSlideIn_0.3s_ease-out]"
                  >
                    <label htmlFor="fullname" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                        <span className="material-icons text-lg">person</span>
                      </span>
                      <input
                        id="fullname"
                        type="text"
                        placeholder="Your full name"
                        className="w-full pl-11 pr-4 py-3 bg-background-dark border border-purple-800/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                      <span className="material-icons text-lg">email</span>
                    </span>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full pl-11 pr-4 py-3 bg-background-dark border border-purple-800/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="password" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Password
                    </label>
                    {!isSignUp && (
                      <a className="text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors" href="#">
                        Forgot Password?
                      </a>
                    )}
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                      <span className="material-icons text-lg">lock</span>
                    </span>
                    <input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3 bg-background-dark border border-purple-800/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {!isSignUp && (
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="remember"
                      className="rounded border-purple-700 text-violet-500 focus:ring-violet-500 bg-background-dark"
                    />
                    <label htmlFor="remember" className="ml-2 block text-sm text-slate-400">
                      Remember me
                    </label>
                  </div>
                )}

                <button
                   disabled={isLoading}
                   type="submit"
                   className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 active:scale-[0.98] transform flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    isSignUp ? "Create Account" : "Sign In"
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-8">
                <div className="flex-1 h-px bg-purple-800/30"></div>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">or continue with</span>
                <div className="flex-1 h-px bg-purple-800/30"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2.5 bg-surface-darker border border-purple-800/40 hover:border-purple-600/50 rounded-xl py-3 text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 hover:bg-surface-lighter">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.76h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2.5 bg-surface-darker border border-purple-800/40 hover:border-purple-600/50 rounded-xl py-3 text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 hover:bg-surface-lighter">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </button>
              </div>

              {/* Terms */}
              <p className="text-xs text-slate-500 text-center mt-6 leading-relaxed">
                By continuing, you agree to our{" "}
                <a className="text-violet-400 hover:underline" href="#">Terms of Service</a>
                {" "}and{" "}
                <a className="text-violet-400 hover:underline" href="#">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background-dark">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-slate-400">Loading...</p>
          </div>
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}
