"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Eye, EyeOff, Globe, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/Logo";
import { useLogin } from "@/hooks/useAuth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const { mutate, isPending, error } = useLogin();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ email, password, remember });
  };

  const errorMessage =
    error && typeof error === "object" && "response" in error
      ? // @ts-expect-error - axios error shape
        error.response?.data?.message ?? "Login failed. Check your credentials."
      : null;

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: form */}
      <div className="flex flex-col px-8 lg:px-16 py-8">
        <header className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
          >
            <Globe className="w-4 h-4" />
            ENG
            <ChevronDown className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 flex items-center">
          <form onSubmit={submit} className="w-full max-w-sm mx-auto space-y-5">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold text-gray-900">Sign In to Continue</h1>
              <p className="text-sm text-gray-500">Sign in to access your dashboard</p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email Address<span className="text-red-500">*</span>
              </label>
              <Input
                id="email"
                type="email"
                placeholder="agent@irrihub.co.ke"
                icon={<Mail className="w-4 h-4" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Password<span className="text-red-500">*</span>
              </label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                icon={<Lock className="w-4 h-4" />}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="hover:text-gray-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-gray-300 text-brand-500 focus:ring-brand-400"
                />
                Keep me logged in
              </label>
              <Link href="#" className="text-blue-600 hover:underline">
                Forgot Password?
              </Link>
            </div>

            {errorMessage && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
              {isPending ? "Signing in..." : "Sign In"}
            </Button>

            <div className="flex items-center gap-3 text-xs text-gray-400">
              <div className="flex-1 h-px bg-gray-200" />
              <span>Or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full"
              disabled
              title="Google sign-in coming soon"
            >
              <GoogleIcon />
              <span className="ml-2">Sign in with Google</span>
            </Button>

            <p className="text-center text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <Link href="#" className="text-blue-600 hover:underline">
                Sign Up
              </Link>
            </p>
          </form>
        </div>

        <footer className="flex items-center justify-between text-xs text-gray-400">
          <span>© 2026 IrriHub. AgTech IoT-CRM Platform</span>
          <span>
            Need help? <Link href="#" className="text-gray-600 hover:underline">Contact Support</Link>
          </span>
        </footer>
      </div>

      {/* Right: hero */}
      <div className="hidden lg:block relative bg-gradient-to-br from-brand-400 via-brand-500 to-brand-700 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_50%)]" />
        <div className="relative h-full flex flex-col px-12 py-16">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold text-white leading-tight">
              Welcome to the all in
              <br />
              one IrriHub management tool.
            </h2>
            <p className="mt-3 text-sm text-white/85">
              Login to access your CRM dashboard to manage your tasks
            </p>
          </div>
          <div className="mt-10 flex-1 flex items-center justify-center">
            <div className="w-full max-w-xl aspect-[4/3] rounded-xl bg-white/95 shadow-2xl flex items-center justify-center text-gray-400 text-sm">
              Dashboard preview
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.15-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.85 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.35-2.1V7.07H2.18a11 11 0 0 0 0 9.86l3.67-2.83Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.46 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.67 2.83C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}
