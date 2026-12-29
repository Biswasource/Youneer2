"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";
import { CountryCodePicker } from "@/components/CountryCodePicker";

interface PasswordStrength {
  score: number;
  label: string;
  barColor: string;
  textColor: string;
}

function getPasswordStrength(value: string): PasswordStrength {
  if (!value) return { score: 0, label: "", barColor: "", textColor: "" };
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  if (value.length < 6) score = 1;

  switch (score) {
    case 1:
      return {
        score: 1,
        label: "Weak",
        barColor: "bg-red-500",
        textColor: "text-red-600",
      };
    case 2:
      return {
        score: 2,
        label: "Fair",
        barColor: "bg-amber-500",
        textColor: "text-amber-600",
      };
    case 3:
      return {
        score: 3,
        label: "Good",
        barColor: "bg-emerald-500",
        textColor: "text-emerald-700",
      };
    default:
      return {
        score: 4,
        label: "Strong",
        barColor: "bg-[#007942]",
        textColor: "text-[#007942]",
      };
  }
}

export default function StudentRegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("Sheikh Ayaan");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("784 813 0003");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("youneer_student_signup");
      if (saved) {
        const parsed = JSON.parse(saved) as {
          fullName?: string;
          phone?: string;
        };
        if (parsed.fullName?.trim()) setFullName(parsed.fullName.trim());
        if (parsed.phone?.trim()) {
          const match = parsed.phone.trim().match(/^(\+\d+)\s*(.*)$/);
          if (match) {
            setCountryCode(match[1]);
            setPhone(match[2]);
          } else {
            setPhone(parsed.phone.trim());
          }
        }
      }
    } catch {
      // Keep default values
    }
  }, []);

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    if (password.length < 8 || !/\d/.test(password)) {
      toast.error("Use at least 8 characters, including a number.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (!agreed) {
      toast.error("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }
    try {
      localStorage.setItem(
        "youneer_student_account",
        JSON.stringify({
          fullName: fullName.trim(),
          phone: `${countryCode} ${phone.trim()}`,
          verified: true,
        })
      );
    } catch {
      // Ignore storage errors
    }
    toast.success("Account created!", {
      description: "Let's complete your student profile.",
    });
    router.push("/student-setup");
  };

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden bg-white px-4 py-4 sm:px-5 lg:h-dvh lg:overflow-hidden">
      <SkyBackdrop />

      <div className="relative z-10 flex w-full max-w-[416px] flex-col items-center">
        {/* Brand logo */}
        <div className="mb-2.5">
          <YouneerLogo className="h-[30px] w-auto" />
        </div>

        {/* Heading */}
        <div className="mb-3.5 text-center">
          <h1 className="text-[23px] font-bold leading-[1.2] tracking-[-0.028em] text-[#0D1111]">
            Sign up to Youneer
          </h1>
        </div>

        {/* Complete sign up form */}
        <form onSubmit={handleSubmit} className="w-full space-y-2.5">
          {/* Full Name */}
          <div className="space-y-1">
            <label
              htmlFor="register-full-name"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="register-full-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="block h-[38px] w-full rounded-[6px] border border-black/[0.15] bg-white px-3.5 text-[13px] font-medium text-[#0D1111] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
            <p className="text-[10.5px] text-[#5B6460]">
              Check this information before continuing.
            </p>
          </div>

          {/* Verified Mobile Number */}
          <div className="space-y-1">
            <label
              htmlFor="register-phone"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="flex h-[38px] w-full items-center rounded-[6px] border border-black/[0.15] bg-white transition-colors focus-within:border-[#007942]/70 focus-within:ring-2 focus-within:ring-[#007942]/15">
              {/* Professional searchable country flag & code picker */}
              <CountryCodePicker
                value={countryCode}
                onChange={setCountryCode}
              />

              <input
                id="register-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="block h-full w-full bg-transparent px-3 text-[13px] font-medium text-[#0D1111] focus:outline-none"
              />

              {/* Verified green check badge */}
              <span
                className="mr-2.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white"
                title="Verified phone number"
                aria-label="Verified"
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            </div>
            <p className="text-[10.5px] font-medium text-[#007942]">
              Your phone number has been verified.
            </p>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label
              htmlFor="register-password"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="block h-[38px] w-full rounded-[6px] border border-black/[0.15] bg-white pr-10 pl-3.5 text-[13px] font-medium text-[#0D1111] placeholder:font-normal placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#5B6460] transition-colors hover:text-[#111715]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.9} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.9} />
                )}
              </button>
            </div>
            {password.length > 0 ? (
              <div className="pt-0.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`h-[3.5px] flex-1 rounded-full transition-colors ${
                        level <= strength.score
                          ? strength.barColor
                          : "bg-[#E5EAE7]"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1 text-[10.5px] text-[#5B6460]">
                  Strength:{" "}
                  <span className={`font-semibold ${strength.textColor}`}>
                    {strength.label}
                  </span>
                </p>
              </div>
            ) : (
              <p className="text-[10.5px] text-[#5B6460]">
                Check this information before continuing.
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label
              htmlFor="register-confirm-password"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="register-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="block h-[38px] w-full rounded-[6px] border border-black/[0.15] bg-white pr-10 pl-3.5 text-[13px] font-medium text-[#0D1111] placeholder:font-normal placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#5B6460] transition-colors hover:text-[#111715]"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.9} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.9} />
                )}
              </button>
            </div>
            {confirmPassword.length > 0 ? (
              <p
                className={`text-[10.5px] font-medium ${
                  passwordsMatch ? "text-[#007942]" : "text-red-600"
                }`}
              >
                {passwordsMatch
                  ? "Passwords match."
                  : "Passwords do not match."}
              </p>
            ) : (
              <p className="text-[10.5px] text-[#5B6460]">
                Check this information before continuing.
              </p>
            )}
          </div>

          {/* Terms checkbox */}
          <label className="flex cursor-pointer items-center gap-2 pt-0.5 text-[10.5px] text-[#4E5659]">
            <input
              type="checkbox"
              required
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="h-3.5 w-3.5 rounded-[3px] border border-[#007942] accent-[#007942]"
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
      </div>
    </main>
  );
}
