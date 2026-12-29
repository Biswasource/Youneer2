"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";

const COMPLETED_STEPS = ["Education", "Interests", "Your Skills", "Your Goals"];

// All 16 avatars from the 4x4 sprite sheet
const TOTAL_AVATARS = 16;

function SpriteAvatar({
  index,
  className = "h-24 w-24",
}: {
  index: number;
  className?: string;
}) {
  const safeIndex = ((index % TOTAL_AVATARS) + TOTAL_AVATARS) % TOTAL_AVATARS;
  const col = safeIndex % 4;
  const row = Math.floor(safeIndex / 4);

  return (
    <span
      role="img"
      aria-label={`Avatar ${safeIndex + 1}`}
      className={`block shrink-0 bg-white bg-no-repeat ${className}`}
      style={{
        backgroundImage: "url('/avatars/avatars-sheet.jpg')",
        backgroundSize: "400% 400%",
        backgroundPosition: `${(col * 100) / 3}% ${(row * 100) / 3}%`,
      }}
    />
  );
}

export default function StudentCompletePage() {
  const router = useRouter();
  // Start on avatar #14 (emerald backwards cap + glasses, matching the screenshot!)
  const [selectedIndex, setSelectedIndex] = useState(14);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const prevAvatar = () => {
    setDirection("prev");
    setSelectedIndex((prev) => (prev - 1 + TOTAL_AVATARS) % TOTAL_AVATARS);
  };
  const nextAvatar = () => {
    setDirection("next");
    setSelectedIndex((prev) => (prev + 1) % TOTAL_AVATARS);
  };

  const handleContinue = () => {
    try {
      localStorage.setItem("youneer_student_avatar_index", String(selectedIndex));
    } catch {
      // Ignore storage errors
    }
    toast.success("Welcome to Youneer!", {
      description: `Avatar #${selectedIndex + 1} saved to your profile.`,
    });
    router.push("/student-dashboard");
  };

  const leftIndex = (selectedIndex - 1 + TOTAL_AVATARS) % TOTAL_AVATARS;
  const rightIndex = (selectedIndex + 1) % TOTAL_AVATARS;

  return (
    <div className="relative flex min-h-dvh w-full flex-col bg-[#FAFBF9] text-[#0D1111] lg:h-dvh lg:overflow-hidden">
      {/* Subtle soft mint/warm-peach left ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 72% at 3% 44%, rgba(190, 232, 211, 0.48) 0%, rgba(242, 224, 200, 0.22) 52%, transparent 82%)",
        }}
      />

      {/* Top navbar with live selected avatar preview */}
      <header className="relative z-10 flex h-[48px] shrink-0 items-center justify-between border-b border-[#E8ECEA] bg-white px-6 lg:px-8">
        <YouneerLogo className="h-[24px] w-auto" />
        <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#2F3537]/40 bg-white">
          <SpriteAvatar index={selectedIndex} className="h-8 w-8" />
        </div>
      </header>

      {/* Main layout */}
      <div className="relative z-10 flex flex-1 flex-col lg:min-h-0 lg:flex-row lg:overflow-hidden">
        {/* Left vertical stepper (all 4 completed) */}
        <aside className="flex shrink-0 flex-col justify-center px-6 py-4 lg:w-[220px] lg:pl-12">
          <p className="mb-3 text-[12px] font-semibold text-[#007942]">
            Student Profile
          </p>

          <nav
            aria-label="Completed profile steps"
            className="flex flex-row gap-4 overflow-x-auto lg:flex-col lg:gap-0"
          >
            {COMPLETED_STEPS.map((label, idx) => {
              const isLast = idx === COMPLETED_STEPS.length - 1;
              return (
                <div key={label} className="flex items-start lg:flex-col">
                  <div className="flex items-center gap-2.5 whitespace-nowrap">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#065F3B] text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#065F3B]">
                      {label}
                    </span>
                  </div>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="ml-[9.5px] hidden h-5 w-px bg-[#065F3B]/50 lg:block"
                    />
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Centered completion content */}
        <main className="flex flex-1 items-center justify-center px-4 py-4 sm:px-5 lg:overflow-hidden lg:pr-24">
          <div className="animate-fade-up flex w-full max-w-[490px] flex-col">
            <h1 className="text-[20px] font-extrabold tracking-[0.02em] text-[#065F3B]">
              PROFILE COMPLETED
            </h1>

            <div className="mt-4 text-center">
              <p className="text-[15px] font-bold text-[#0D1111]">
                Your Student Profile has Been Completed
              </p>
              <p className="mx-auto mt-1.5 max-w-[360px] text-[12px] leading-[1.5] text-[#353D39]">
                Guess not only 100 coins You also have unlocked new set of
                avatars to make your profile more cool{" "}
                <span aria-hidden="true">🌟</span>
              </p>
              <p className="mt-3 text-[11px] text-[#66706C]">
                Please select your avatar for profile picture ({selectedIndex + 1}
                /{TOTAL_AVATARS})
              </p>
            </div>

            {/* 3-avatar carousel browsing all 16 avatars */}
            <div className="mt-4 flex flex-col items-center">
              <div className="flex items-center justify-center gap-4 sm:gap-6">
                <button
                  key={`left-${leftIndex}`}
                  type="button"
                  onClick={prevAvatar}
                  aria-label="Previous avatar"
                  className="cursor-pointer overflow-hidden rounded-[16px] bg-white p-1 opacity-40 transition-all duration-200 hover:scale-105 hover:opacity-80 active:scale-95"
                >
                  <SpriteAvatar
                    index={leftIndex}
                    className="h-24 w-24 rounded-[12px]"
                  />
                </button>

                <button
                  key={`center-${selectedIndex}`}
                  type="button"
                  aria-label={`Selected avatar ${selectedIndex + 1}`}
                  className={`cursor-default overflow-hidden rounded-[20px] border border-[#CFD6D2] bg-white p-2.5 shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition-transform duration-200 hover:scale-[1.03] ${
                    direction === "next"
                      ? "animate-avatar-next"
                      : "animate-avatar-prev"
                  }`}
                >
                  <SpriteAvatar
                    index={selectedIndex}
                    className="h-32 w-32 rounded-[14px]"
                  />
                </button>

                <button
                  key={`right-${rightIndex}`}
                  type="button"
                  onClick={nextAvatar}
                  aria-label="Next avatar"
                  className="cursor-pointer overflow-hidden rounded-[16px] bg-white p-1 opacity-40 transition-all duration-200 hover:scale-105 hover:opacity-80 active:scale-95"
                >
                  <SpriteAvatar
                    index={rightIndex}
                    className="h-24 w-24 rounded-[12px]"
                  />
                </button>
              </div>

              {/* Left / Right carousel controls */}
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevAvatar}
                  aria-label="Previous avatar"
                  className="cursor-pointer rounded-md p-1 text-[#727C77] transition-all hover:bg-[#EDF2EF] hover:text-[#111715] active:scale-90"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
                </button>
                <button
                  type="button"
                  onClick={nextAvatar}
                  aria-label="Next avatar"
                  className="cursor-pointer rounded-md p-1 text-[#727C77] transition-all hover:bg-[#EDF2EF] hover:text-[#111715] active:scale-90"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-5">
              <p className="text-[16px] font-bold leading-snug text-[#0D1111]">
                Find out what we think about you{" "}
                <span aria-hidden="true">😉</span>
              </p>
              <p className="mt-1 text-[11px] text-[#66706C]">
                Get set to embark on your journey! You&apos;re all set and ready
                to take off.
              </p>
            </div>

            <div className="mt-4">
              <ContinueButton title="Continue" onClick={handleContinue} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
