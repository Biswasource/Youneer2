"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";

export default function StudentLoginPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "youneer_student_account",
        JSON.stringify({ fullName: fullName.trim() })
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
    toast.success(`Welcome back, ${fullName.trim()}!`);
    router.push("/student-setup");
  };

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden bg-white px-4 py-5 sm:px-5 lg:h-dvh lg:overflow-hidden">
      <SkyBackdrop />

      <div className="relative z-10 flex w-full max-w-[416px] flex-col items-center">
        {/* Brand logo */}
        <div className="mb-3.5">
          <YouneerLogo className="h-[32px] w-auto" />
        </div>

        {/* Heading & subtitle */}
        <div className="mb-4 text-center">
          <h1 className="text-[25px] font-bold leading-[1.2] tracking-[-0.028em] text-[#0D1111]">
            Login to your Account
          </h1>
          <p className="mt-1.5 text-[12px] font-normal text-[#636B6E]">
            Don&apos;t have an account?{" "}
            <Link
              href="/student-signup"
              className="font-semibold text-[#007942] transition-opacity hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="w-full space-y-3.5">
          {/* Full Name */}
          <div className="space-y-1">
            <label
              htmlFor="student-full-name"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Full Name
            </label>
            <input
              id="student-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="enter your name"
              className="block h-[40px] w-full rounded-[6px] border border-black/[0.12] bg-white/80 px-3.5 text-[13px] text-[#0D1111] placeholder:text-[#9DA5A9] placeholder:italic transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
            <p className="text-[10.5px] text-[#5B6460]">Enter your full name.</p>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label
              htmlFor="student-password"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="student-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="enter your password"
                className="block h-[40px] w-full rounded-[6px] border border-black/[0.12] bg-white/80 pr-10 pl-3.5 text-[13px] text-[#0D1111] placeholder:text-[#9DA5A9] placeholder:italic transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#7A8488] transition-colors hover:text-[#2F3537] focus:outline-none"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.9} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.9} />
                )}
              </button>
            </div>
            <div className="flex items-start justify-between gap-2 pt-0.5">
              <p className="text-[10.5px] text-[#5B6460]">
                Enter your password to continue.
              </p>
              <Link
                href="#forgot-password"
                onClick={(e) => e.preventDefault()}
                className="shrink-0 text-[11px] font-semibold text-[#007942] transition-opacity hover:underline"
              >
                Forgot password
              </Link>
            </div>
          </div>

          {/* Terms checkbox */}
          <label className="flex cursor-pointer items-center gap-2 pt-1 text-[10.5px] text-[#4E5659]">
            <input
              type="checkbox"
              required
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="h-3.5 w-3.5 rounded-[3px] border border-[#9DA5A9] accent-[#007942]"
            />
            <span>
              By creating An account, you agree to the{" "}
              <Link
                href="/terms"
                className="text-[#007942] underline underline-offset-2"
              >
                Term of Services
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-[#007942] underline underline-offset-2"
              >
                Privacy Policy
              </Link>
            </span>
          </label>

          {/* 3D tactile Continue button */}
          <div className="pt-1">
            <ContinueButton type="submit" title="Continue" />
          </div>
        </form>

        {/* OR divider */}
        <div className="my-3.5 flex w-full items-center gap-3">
          <span className="h-px flex-1 bg-black/[0.08]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#5B6460]">
            OR
          </span>
          <span className="h-px flex-1 bg-black/[0.08]" />
        </div>

        {/* Social login buttons */}
        <SocialAuthButtons />
      </div>
    </main>
  );
}

