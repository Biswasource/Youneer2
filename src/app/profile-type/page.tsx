"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";

type ProfileType = "student" | "teacher" | "school";

interface ProfileOption {
  id: ProfileType;
  label: string;
  iconSrc: string;
  iconAlt: string;
}

const PROFILE_OPTIONS: ProfileOption[] = [
  {
    id: "student",
    label: "I'm a Student",
    iconSrc: "/icons/bag.png",
    iconAlt: "Student backpack",
  },
  {
    id: "teacher",
    label: "I'm a Teacher",
    iconSrc: "/icons/teacher.png",
    iconAlt: "Teacher avatar",
  },
  {
    id: "school",
    label: "I'm a School",
    iconSrc: "/icons/school.png",
    iconAlt: "School building",
  },
];

export default function ProfileTypePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<ProfileType>("school");

  const handleSelect = (id: ProfileType) => {
    setSelected(id);
    try {
      localStorage.setItem("youneer_profile_type", id);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    if (id === "school") {
      router.push("/school-signup");
    } else if (id === "student") {
      router.push("/student-type");
    }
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
            Welcome to Youneer
          </h1>
          <p className="mt-1.5 text-[13.5px] font-normal text-[#636B6E]">
            Select your profile type to begin your journey
          </p>
        </div>

        {/* Profile type option cards */}
        <div className="w-full space-y-3" role="radiogroup" aria-label="Profile type">
          {PROFILE_OPTIONS.map((option) => {
            const isSelected = selected === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelect(option.id)}
                className={`group flex h-[64px] w-full cursor-pointer items-center justify-between rounded-[11px] border bg-white px-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-all focus:outline-none focus:ring-2 focus:ring-[#007942]/20 ${
                  isSelected
                    ? "border-[#007942] shadow-[0_2px_10px_rgba(0,121,66,0.08)]"
                    : "border-black/[0.04] hover:border-[#007942]/50"
                }`}
              >
                <span className="flex items-center gap-3.5">
                  <span className="relative h-[42px] w-[42px] shrink-0 overflow-hidden rounded-[9px]">
                    <Image
                      src={option.iconSrc}
                      alt={option.iconAlt}
                      fill
                      sizes="42px"
                      className="object-contain"
                    />
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1D2224]">
                    {option.label}
                  </span>
                </span>

                <ArrowRight
                  className="h-4 w-4 text-[#007942] transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
