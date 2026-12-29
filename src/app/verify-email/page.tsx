"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";

const OTP_LENGTH = 6;

export default function VerifyEmailPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [email, setEmail] = useState("admin@school.edu");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("youneer_school_signup");
      if (saved) {
        const parsed = JSON.parse(saved) as { email?: string };
        if (parsed.email) {
          setEmail(parsed.email);
        }
      }
    } catch {
      // Fallback to default placeholder email
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    const next = [...digits];
    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, OTP_LENGTH - index).split("");
      chars.forEach((char, offset) => {
        next[index + offset] = char;
      });
      setDigits(next);
      const focusIdx = Math.min(index + chars.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    next[index] = cleaned;
    setDigits(next);
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleResend = () => {
    toast.success("Verification code resent", {
      description: `Check ${email} for your new 6-digit code.`,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < OTP_LENGTH) {
      const firstEmpty = digits.findIndex((d) => !d);
      if (firstEmpty !== -1) inputRefs.current[firstEmpty]?.focus();
      return;
    }
    try {
      localStorage.setItem("youneer_email_verified", "true");
    } catch {
      // Ignore storage errors
    }
    router.push("/create-password");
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
        <div className="mb-8 text-center">
          <h1 className="text-[25px] font-bold leading-[1.2] tracking-[-0.028em] text-[#0D1111]">
            Verify your email
          </h1>
          <p className="mt-1.5 text-[13px] font-normal text-[#636B6E]">
            Enter the 6-digit code sent to {email}
          </p>
        </div>

        {/* Verification form */}
        <form onSubmit={handleSubmit} className="w-full">
          {/* 6-digit code inputs */}
          <div
            className="flex items-center justify-center gap-2.5"
            role="group"
            aria-label="6-digit verification code"
          >
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                placeholder="–"
                aria-label={`Digit ${index + 1}`}
                className="h-[46px] w-[46px] rounded-[7px] border border-black/[0.06] bg-white text-center text-[16px] font-medium text-[#0D1111] shadow-[0_1px_3px_rgba(15,23,42,0.04)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
            ))}
          </div>

          {/* Resend code link */}
          <p className="mt-5 text-center text-[11.5px] font-medium text-[#007942]">
            Didn&apos;t receive the code?{" "}
            <button
              type="button"
              onClick={handleResend}
              className="ml-1 cursor-pointer font-medium text-[#007942] transition-opacity hover:underline focus:outline-none"
            >
              Resend code
            </button>
          </p>

          {/* Primary verify button */}
          <div className="mt-6">
            <ContinueButton type="submit" title="Verify email" hasArrow />
          </div>
        </form>

        {/* Change email address link */}
        <Link
          href="/school-signup"
          className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-normal text-[#6B7275] transition-colors hover:text-[#2F3537]"
        >
          <ArrowLeft className="h-3 w-3" strokeWidth={2} />
          <span>Change email address</span>
        </Link>
      </div>
    </main>
  );
}

