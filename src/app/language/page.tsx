"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";

type LanguageCode = "en" | "ar";

interface LanguageOption {
  code: LanguageCode;
  label: string;
  dir: "ltr" | "rtl";
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

export default function LanguagePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<LanguageCode>("en");

  const handleContinue = () => {
    try {
      localStorage.setItem("youneer_language", selected);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    router.push("/profile-type");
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
            Choose your language
          </h1>
          <p className="mt-1.5 text-[13.5px] font-normal text-[#636B6E]">
            You can change this later in settings
          </p>
        </div>

        {/* Language selection card */}
        <div className="w-full rounded-[10px] border border-black/[0.04] bg-white px-4 pt-4 pb-10 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <p className="mb-3 text-[11.5px] font-semibold text-[#1F2426]">
            Select language
          </p>

          <div
            role="radiogroup"
            aria-label="Select language"
            className="space-y-2.5"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = selected === option.code;

              return (
                <button
                  key={option.code}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected(option.code)}
                  className={`flex h-[46px] w-full cursor-pointer items-center justify-between rounded-[7px] border bg-white px-3.5 text-[13px] font-medium text-[#1D2224] transition-colors focus:outline-none focus:ring-2 focus:ring-[#007942]/20 ${
                    isSelected
                      ? "border-[#007942]"
                      : "border-[#E6EAEC] hover:border-[#C5D3CC]"
                  }`}
                >
                  <span dir={option.dir}>{option.label}</span>

                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className="h-[10px] w-[10px] rounded-full bg-[#007942]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-[10px] w-[10px] rounded-full border-[1.25px] border-[#007942]/75"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary continue button */}
        <div className="mt-5 w-full">
          <ContinueButton title="Continue" onClick={handleContinue} />
        </div>
      </div>
    </main>
  );
}

