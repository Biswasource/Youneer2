"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { ContinueButton } from "@/components/ContinueButton";

const OTP_LENGTH = 6;
const INITIAL_SECONDS = 30;

function YouneerMark({ className = "h-[42px] w-auto" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 42 44"
      fill="none"
      role="img"
      aria-label="Youneer"
      className={className}
    >
      <g fill="#066B3E">
        {/* Left leaf lobe */}
        <path d="M5.5 6.5C11.5 5.8 18.8 9.2 21.8 15.8C23.1 18.7 22.8 22.2 20.6 24.4C14.8 23.6 8.3 19.6 5.6 13.4C4.4 10.6 4.4 8.1 5.5 6.5Z" />
        {/* Right leaf lobe */}
        <path d="M35.5 6.5C30.4 6.1 24.5 9.2 22.2 15.1C20.9 18.4 21.3 22.2 23.4 24.3C28.4 23.2 33.4 19.2 35.6 13.4C36.6 10.7 36.5 8.1 35.5 6.5Z" />
        {/* Stem */}
        <rect x="16.2" y="20.5" width="11.2" height="19.5" rx="5.6" />
      </g>
    </svg>
  );
}

export default function StudentVerifyPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [phone, setPhone] = useState("+91 784 813 0003");
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("youneer_student_signup");
      if (saved) {
        const parsed = JSON.parse(saved) as { phone?: string };
        if (parsed.phone && parsed.phone.trim()) {
          setPhone(parsed.phone.trim());
        }
      }
    } catch {
      // Keep default phone number
    }
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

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
    setSecondsLeft(INITIAL_SECONDS);
    setDigits(Array(OTP_LENGTH).fill(""));
    toast.success("OTP resent", {
      description: `A new 6-digit code was sent to ${phone}.`,
    });
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < OTP_LENGTH) {
      toast.error("Please enter all 6 digits.");
      const firstEmpty = digits.findIndex((d) => !d);
      if (firstEmpty !== -1) inputRefs.current[firstEmpty]?.focus();
      return;
    }
    try {
      localStorage.setItem("youneer_student_verified", "true");
    } catch {
      // Ignore storage errors
    }
    toast.success("Phone number verified!");
    router.push("/student-register");
  };

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-white px-4 py-6 lg:h-dvh lg:overflow-hidden">
      <SkyBackdrop />

      {/* Centered frosted card */}
      <div className="relative z-10 flex w-full max-w-[460px] flex-col items-center rounded-[20px] border border-black/[0.06] bg-white/90 px-8 pt-11 pb-10 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur-md">
        {/* Close button */}
        <Link
          href="/student-signup"
          aria-label="Close verification"
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111715] shadow-sm transition-colors hover:bg-[#F5F7F6]"
        >
          <X className="h-4 w-4" strokeWidth={2.2} />
        </Link>

        {/* Leaf Y logo mark */}
        <div className="mb-5">
          <YouneerMark className="h-[46px] w-auto" />
        </div>

        {/* Phone number */}
        <p className="text-center text-[14.5px] font-semibold text-[#303638]">
          &ldquo;{phone}&rdquo;
        </p>

        {/* Verification form */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex w-full flex-col items-center"
        >
          <p className="mb-3 text-center text-[12px] text-[#4E5659]">
            Enter your 6 - digit code.
          </p>

          {/* 6-digit OTP inputs */}
          <div>
            <div
              className="flex items-center justify-center gap-2.5"
              role="group"
              aria-label="6-digit OTP code"
            >
              {digits.map((digit, index) => {
                const filled = Boolean(digit);
                return (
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
                    aria-label={`Digit ${index + 1}`}
                    className={`h-[44px] w-[42px] rounded-[7px] border bg-white text-center text-[15px] font-medium text-[#0D1111] transition-colors focus:border-[#007942] focus:outline-none focus:ring-2 focus:ring-[#007942]/15 ${
                      filled ? "border-[#5A6266]" : "border-[#DDE3E5]"
                    }`}
                  />
                );
              })}
            </div>

            <p className="mt-2 text-left text-[10.5px] text-[#5B6460]">
              {secondsLeft > 0
                ? `Code expires in ${secondsLeft}s`
                : "Code expired. Please resend OTP."}
            </p>
          </div>

          {/* Resend OTP */}
          <div className="mt-5 text-center">
            <p className="text-[11.5px] text-[#4E5659]">
              Didn&apos;t receive an OTP?
            </p>
            <button
              type="button"
              onClick={handleResend}
              className="mt-0.5 cursor-pointer text-[11.5px] font-semibold text-[#064A30] underline underline-offset-2 transition-opacity hover:opacity-80"
            >
              Resend OTP
            </button>
          </div>

          {/* Tactile 3D Continue button */}
          <div className="mt-8 w-full max-w-[330px]">
            <ContinueButton type="submit" title="Continue" />
          </div>
        </form>
      </div>
    </main>
  );
}
