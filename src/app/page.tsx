"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success(`Signed in as ${email}`, {
      description: "Demo mode active.",
    });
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
            Log in to Youneer
          </h1>
          <p className="mt-1.5 text-[13.5px] font-normal text-[#636B6E]">
            Welcome back to your school workspace
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* School email address */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              School email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@school.edu"
              className="block h-[42px] w-full rounded-[6px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="block h-[42px] w-full rounded-[6px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
            <div className="pt-0.5">
              <Link
                href="#forgot-password"
                onClick={(e) => e.preventDefault()}
                className="text-[11.5px] font-normal text-[#6B7275] transition-colors hover:text-[#2F3537]"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          {/* Primary submit button */}
          <div className="pt-2">
            <ContinueButton type="submit" title="Log in" hasArrow />
          </div>
        </form>

        {/* Bottom sign-up prompt */}
        <p className="mt-4 text-center text-[12px] font-medium text-[#007942]">
          New to Youneer?{" "}
          <Link
            href="/language"
            className="ml-1 font-medium text-[#007942] transition-opacity hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

