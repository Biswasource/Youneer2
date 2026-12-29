"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";

interface PasswordStrength {
  score: number;
  label: string;
  barColor: string;
  textColor: string;
}

function getPasswordStrength(value: string): PasswordStrength {
  if (!value) {
    return { score: 0, label: "", barColor: "", textColor: "" };
  }

  let score = 0;
  if (value.length >= 8) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  // Ensure very short passwords always report Weak
  if (value.length < 6) {
    score = 1;
  }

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

export default function CreatePasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password.length < 8 || !/\d/.test(password)) {
      toast.error("Use at least 8 characters, including a number.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      localStorage.setItem("youneer_account_created", "true");
    } catch {
      // Ignore storage errors in restricted contexts
    }
    toast.success("Account created successfully!");
    router.push("/dashboard");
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
            Create a password
          </h1>
          <p className="mt-1.5 text-[13.5px] font-normal text-[#636B6E]">
            Secure your school account
          </p>
        </div>

        {/* Create password form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="block h-[42px] w-full rounded-[6px] border border-[#E2E7EA] bg-white pr-10 pl-3.5 text-[13px] text-[#0D1111] shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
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

            {/* Password strength indicator */}
            {password.length > 0 && (
              <div className="pt-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`h-[4px] flex-1 rounded-full transition-colors ${
                        level <= strength.score
                          ? strength.barColor
                          : "bg-[#E5EAE7]"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1 text-[11px] text-[#6B7275]">
                  Strength:{" "}
                  <span className={`font-semibold ${strength.textColor}`}>
                    {strength.label}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Confirm password */}
          <div className="space-y-1.5">
            <label
              htmlFor="confirm-password"
              className="block text-[11.5px] font-medium text-[#2F3537]"
            >
              Confirm password
            </label>
            <div className="relative">
              <input
                id="confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Enter your password again"
                className="block h-[42px] w-full rounded-[6px] border border-[#E2E7EA] bg-white pr-10 pl-3.5 text-[13px] text-[#0D1111] shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#7A8488] transition-colors hover:text-[#2F3537] focus:outline-none"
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
                className={`pt-0.5 text-[11px] font-medium ${
                  passwordsMatch ? "text-[#007942]" : "text-red-600"
                }`}
              >
                {passwordsMatch
                  ? "Passwords match."
                  : "Passwords do not match."}
              </p>
            ) : (
              <p className="pt-0.5 text-[11px] font-normal text-[#6B7275]">
                Use at least 8 characters, including a number.
              </p>
            )}
          </div>

          {/* Primary create account button */}
          <div className="pt-2">
            <ContinueButton type="submit" title="Create account" hasArrow />
          </div>
        </form>
      </div>
    </main>
  );
}
