"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";

function AuthPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (searchParams.get("mode") === "signup") {
      setIsSignUp(true);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex bg-background-dark relative overflow-hidden">
      {/* Floating Background Orbs */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] pointer-events-none animate-[float_8s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-[-150px] right-[-100px] w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px] pointer-events-none animate-[float_10s_ease-in-out_infinite_2s]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-surface-darker to-background-dark"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-primary/10 rounded-2xl rotate-12 animate-[float_7s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-32 right-20 w-24 h-24 border border-indigo-500/10 rounded-full animate-[float_9s_ease-in-out_infinite_1s]"></div>
        <div className="absolute top-1/3 right-32 w-16 h-16 bg-primary/5 rounded-lg rotate-45 animate-[float_6s_ease-in-out_infinite_3s]"></div>

        <div className="relative z-10 max-w-md text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="bg-primary/10 p-2.5 rounded-xl border border-primary/20">
              <span className="material-icons text-primary text-3xl">policy</span>
            </div>
            <span className="font-bold text-3xl tracking-tight text-white">Truth Lens</span>
          </div>

          <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
            Verify the World&apos;s{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-indigo-400 gradient-text text-transparent">
              Information
            </span>
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed mb-12">
            Join thousands of journalists, researchers, and truth-seekers using our AI-powered verification engine.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-surface-dark/50 backdrop-blur-sm border border-slate-700/30 rounded-xl p-4">
              <div className="text-2xl font-bold text-white mb-1">40+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Databases</div>
            </div>
            <div className="bg-surface-dark/50 backdrop-blur-sm border border-slate-700/30 rounded-xl p-4">
              <div className="text-2xl font-bold text-white mb-1">99.2%</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Accuracy</div>
            </div>
            <div className="bg-surface-dark/50 backdrop-blur-sm border border-slate-700/30 rounded-xl p-4">
              <div className="text-2xl font-bold text-white mb-1">50K+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Users</div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mt-12 bg-surface-dark/30 backdrop-blur-sm border border-slate-700/20 rounded-2xl p-6 text-left">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-icons text-yellow-500 text-sm">star</span>
              ))}
            </div>
            <p className="text-slate-300 text-sm leading-relaxed italic mb-4">
              &ldquo;Truth Lens has completely transformed our newsroom&apos;s fact-checking workflow. What used to take hours now takes seconds.&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
                SJ
              </div>
              <div>
                <div className="text-sm font-medium text-white">Sarah Johnson</div>
                <div className="text-xs text-slate-500">Editor-in-Chief, Global News</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-10">
            <div className="bg-primary/10 p-1.5 rounded-lg">
              <span className="material-icons text-primary text-xl">policy</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Truth Lens</span>
          </div>

          {/* Card */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-indigo-500/10 to-primary/20 rounded-2xl blur-xl opacity-50"></div>
            <div className="relative bg-surface-dark/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 sm:p-10 shadow-2xl">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">
                  {isSignUp ? "Create your account" : "Welcome back"}
                </h1>
                <p className="text-slate-400 text-sm">
                  {isSignUp
                    ? "Start verifying information in seconds"
                    : "Sign in to continue to Truth Lens"}
                </p>
              </div>

              {/* Tab Toggle */}
              <div className="flex bg-surface-darker rounded-xl p-1 mb-8 border border-slate-700/30">
                <button
                  onClick={() => setIsSignUp(false)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    !isSignUp
                      ? "bg-primary text-white shadow-lg shadow-primary/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignUp(true)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isSignUp
                      ? "bg-primary text-white shadow-lg shadow-primary/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form */}
              <form onSubmit={(e) => { e.preventDefault(); router.push("/dashboard"); }} className="space-y-5">
                {/* Full Name (Sign Up only) */}
                {isSignUp && (
                  <div className="space-y-2 animate-[fadeSlideIn_0.3s_ease-out]">
                    <label className="text-sm font-medium text-slate-300" htmlFor="fullName">
                      Full Name
                    </label>
                    <div className="relative group">
                      <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-lg group-focus-within:text-primary transition-colors">
                        person
                      </span>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-surface-darker border border-slate-700/50 rounded-xl py-3 pl-11 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-sm"
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300" htmlFor="email">
                    Email Address
                  </label>
                  <div className="relative group">
                    <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-lg group-focus-within:text-primary transition-colors">
                      mail
                    </span>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-surface-darker border border-slate-700/50 rounded-xl py-3 pl-11 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-sm"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-300" htmlFor="password">
                      Password
                    </label>
                    {!isSignUp && (
                      <a href="#" className="text-xs text-primary hover:text-primary-dark transition-colors">
                        Forgot password?
                      </a>
                    )}
                  </div>
                  <div className="relative group">
                    <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-lg group-focus-within:text-primary transition-colors">
                      lock
                    </span>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full bg-surface-darker border border-slate-700/50 rounded-xl py-3 pl-11 pr-11 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      <span className="material-icons text-lg">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Confirm Password (Sign Up only) */}
                {isSignUp && (
                  <div className="space-y-2 animate-[fadeSlideIn_0.3s_ease-out]">
                    <label className="text-sm font-medium text-slate-300" htmlFor="confirmPassword">
                      Confirm Password
                    </label>
                    <div className="relative group">
                      <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-lg group-focus-within:text-primary transition-colors">
                        lock
                      </span>
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full bg-surface-darker border border-slate-700/50 rounded-xl py-3 pl-11 pr-11 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        <span className="material-icons text-lg">
                          {showConfirmPassword ? "visibility_off" : "visibility"}
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Terms (Sign Up only) */}
                {isSignUp && (
                  <div className="flex items-start gap-3 animate-[fadeSlideIn_0.3s_ease-out]">
                    <input
                      id="terms"
                      type="checkbox"
                      className="mt-1 w-4 h-4 rounded border-slate-600 bg-surface-darker text-primary focus:ring-primary/30 focus:ring-offset-0 cursor-pointer"
                    />
                    <label htmlFor="terms" className="text-xs text-slate-400 leading-relaxed cursor-pointer">
                      I agree to the{" "}
                      <a href="#" className="text-primary hover:text-primary-dark transition-colors underline underline-offset-2">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-primary hover:text-primary-dark transition-colors underline underline-offset-2">
                        Privacy Policy
                      </a>
                    </label>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary-dark hover:to-blue-700 text-white py-3.5 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:translate-y-[-1px] active:translate-y-0 flex items-center justify-center gap-2 text-sm"
                >
                  <span className="material-icons text-lg">
                    {isSignUp ? "person_add" : "login"}
                  </span>
                  {isSignUp ? "Create Account" : "Sign In"}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-7">
                <div className="flex-1 h-px bg-slate-700/50"></div>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">or continue with</span>
                <div className="flex-1 h-px bg-slate-700/50"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2.5 bg-surface-darker border border-slate-700/50 hover:border-slate-600 rounded-xl py-3 text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 hover:bg-surface-lighter">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2.5 bg-surface-darker border border-slate-700/50 hover:border-slate-600 rounded-xl py-3 text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 hover:bg-surface-lighter">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub
                </button>
              </div>

              {/* Bottom Link */}
              <p className="text-center text-sm text-slate-400 mt-8">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-primary hover:text-primary-dark font-medium transition-colors"
                >
                  {isSignUp ? "Sign in" : "Sign up"}
                </button>
              </p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-8">
            <Link
              href="/"
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors inline-flex items-center gap-1.5"
            >
              <span className="material-icons text-sm">arrow_back</span>
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background-dark">
        <div className="animate-spin">
          <span className="material-icons text-primary text-4xl">autorenew</span>
        </div>
      </div>
    }>
      <AuthPageContent />
    </Suspense>
  );
}
