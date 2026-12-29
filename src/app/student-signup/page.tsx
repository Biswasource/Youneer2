"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { CountryCodePicker } from "@/components/CountryCodePicker";

export default function StudentSignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "youneer_student_signup",
        JSON.stringify({
          fullName: fullName.trim(),
          phone: `${countryCode} ${phone.trim()}`,
        })
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
    toast.success("OTP sent!", {
      description: `Verification code sent to ${countryCode} ${phone.trim()}.`,
    });
    router.push("/student-verify");
  };

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden bg-white px-4 py-5 sm:px-5 lg:h-dvh lg:overflow-hidden">
      <SkyBackdrop />

      <div className="relative z-10 flex w-full max-w-[416px] flex-col items-center">
        {/* Brand logo */}
        <div className="mb-3.5">
          <YouneerLogo className="h-[32px] w-auto" />
        </div>

        {/* Heading */}
        <div className="mb-5 text-center">
          <h1 className="text-[25px] font-bold leading-[1.2] tracking-[-0.028em] text-[#0D1111]">
            Sign up to Youneer
          </h1>
        </div>

        {/* Sign up form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* Full Name */}
          <div className="space-y-1">
            <label
              htmlFor="signup-full-name"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Full Name
            </label>
            <input
              id="signup-full-name"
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

          {/* Mobile Number */}
          <div className="space-y-1">
            <label
              htmlFor="signup-mobile"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="flex h-[40px] w-full items-center rounded-[6px] border border-black/[0.12] bg-white/80 transition-colors focus-within:border-[#007942]/70 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#007942]/15">
              {/* Professional searchable country flag & code picker */}
              <CountryCodePicker
                value={countryCode}
                onChange={setCountryCode}
              />

              {/* Phone number input */}
              <input
                id="signup-mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="000 000 0000"
                className="block h-full w-full bg-transparent px-3 text-[13px] text-[#0D1111] placeholder:text-[#9DA5A9] placeholder:italic focus:outline-none"
              />
            </div>
            <p className="text-[10.5px] text-[#5B6460]">
              Choose a country code and enter your number.
            </p>
          </div>

          {/* Terms checkbox */}
          <label className="flex cursor-pointer items-center gap-2 pt-0.5 text-[10.5px] text-[#4E5659]">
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
              .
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

