"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";

export default function SchoolSignupPage() {
  const router = useRouter();
  const [schoolName, setSchoolName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "youneer_school_signup",
        JSON.stringify({ schoolName, email })
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
    router.push("/verify-email");
  };

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden bg-white px-4 py-6 sm:px-5 lg:h-dvh lg:overflow-hidden">
      <SkyBackdrop />

      <div className="relative z-10 flex w-full max-w-[416px] flex-col items-center">
        {/* Brand logo */}
        <div className="mb-6">
          <YouneerLogo className="h-[34px] w-auto" />
        </div>

        {/* Heading & subtitle */}
        <div className="mb-7 text-center">
          <h1 className="text-[25px] font-bold leading-[1.2] tracking-[-0.028em] text-[#0D1111]">
            Create your school account
          </h1>
          <p className="mt-1.5 text-[13.5px] font-normal text-[#636B6E]">
            Let&apos;s get your school started on Youneer
          </p>
        </div>

        {/* School signup form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* School name */}
          <div className="space-y-1.5">
            <label
              htmlFor="school-name"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              School name
            </label>
            <input
              id="school-name"
              name="schoolName"
              type="text"
              autoComplete="organization"
              required
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="Enter your school name"
              className="block h-[42px] w-full rounded-[6px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
          </div>

          {/* School email address */}
          <div className="space-y-1.5">
            <label
              htmlFor="school-email"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              School email address
            </label>
            <input
              id="school-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@school.edu"
              className="block h-[42px] w-full rounded-[6px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
            <p className="pt-0.5 text-[11px] font-normal text-[#6B7275]">
              We&apos;ll send a verification code to this email.
            </p>
          </div>

          {/* Primary continue button */}
          <div className="pt-2">
            <ContinueButton type="submit" title="Continue" />
          </div>
        </form>

        {/* Bottom login prompt */}
        <p className="mt-4 text-center text-[12px] font-medium text-[#007942]">
          Already have an account?{" "}
          <Link
            href="/"
            className="ml-1 font-medium text-[#007942] transition-opacity hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}

