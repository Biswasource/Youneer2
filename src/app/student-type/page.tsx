"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, GraduationCap } from "lucide-react";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";

type StudentType = "12-ongoing" | "in-college" | "for-upskill";

interface StudentOption {
  id: StudentType;
  label: string;
  iconSrc?: string;
  iconAlt?: string;
}

const STUDENT_OPTIONS: StudentOption[] = [
  {
    id: "12-ongoing",
    label: "12 Ongoing",
    iconSrc: "/icons/bag.png",
    iconAlt: "School backpack",
  },
  {
    id: "in-college",
    label: "In College",
    iconSrc: "/icons/teacher.png",
    iconAlt: "College student",
  },
  {
    id: "for-upskill",
    label: "For Upskill",
  },
];

export default function StudentTypePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<StudentType>("12-ongoing");

  const handleSelect = (id: StudentType) => {
    setSelected(id);
    try {
      localStorage.setItem("youneer_student_type", id);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    router.push("/student-login");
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
            Select your student profile type
          </p>
        </div>

        {/* Student profile type cards */}
        <div
          className="w-full space-y-3"
          role="radiogroup"
          aria-label="Student profile type"
        >
          {STUDENT_OPTIONS.map((option) => {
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
                  {option.iconSrc ? (
                    <span className="relative h-[42px] w-[42px] shrink-0 overflow-hidden rounded-[9px]">
                      <Image
                        src={option.iconSrc}
                        alt={option.iconAlt ?? option.label}
                        fill
                        sizes="42px"
                        className="object-contain"
                      />
                    </span>
                  ) : (
                    <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[9px] bg-[#EEF5FB] text-[#2B4F81]">
                      <GraduationCap className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                  )}
                  <span
                    className={`text-[13.5px] font-semibold transition-colors ${
                      isSelected
                        ? "text-[#0D1111]"
                        : "text-[#7A8285] group-hover:text-[#1D2224]"
                    }`}
                  >
                    {option.label}
                  </span>
                </span>

                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? "border-[#007942] text-[#007942]"
                      : "border-[#A5ADB0] text-[#8E9699] group-hover:border-[#007942]/70 group-hover:text-[#007942]"
                  }`}
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[1px]"
                    strokeWidth={2}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
