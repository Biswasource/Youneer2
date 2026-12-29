"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";
import { StudentSidebar } from "@/components/StudentSidebar";

const TOTAL_AVATARS = 16;

function StudentAvatar({
  index,
  className = "h-8 w-8",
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
      aria-label="Student avatar"
      className={`block shrink-0 rounded-full bg-white bg-no-repeat ${className}`}
      style={{
        backgroundImage: "url('/avatars/avatars-sheet.jpg')",
        backgroundSize: "400% 400%",
        backgroundPosition: `${(col * 100) / 3}% ${(row * 100) / 3}%`,
      }}
    />
  );
}

export default function StudentAssessmentIntroPage() {
  const router = useRouter();
  const [avatarIndex, setAvatarIndex] = useState(14);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("youneer_student_avatar_index");
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed)) {
          setAvatarIndex(parsed);
        }
      }
    } catch {
      // Keep default avatar index
    }
  }, []);

  const handleStart = () => {
    router.push("/student-assessment-ready");
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#FAFBF9] text-[#0D1111] lg:h-dvh lg:overflow-hidden">
      {/* Top navbar */}
      <header className="relative z-20 flex h-[52px] shrink-0 items-center justify-between border-b border-[#E9EEEC] bg-white px-5">
        <YouneerLogo className="h-[25px] w-auto" />
        <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#2F3537]/40 bg-[#E6EAE9]">
          <StudentAvatar index={avatarIndex} className="h-8 w-8" />
        </div>
      </header>

      {/* Body with slim icon rail + workspace */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Soft top ambient mint/peach glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[240px]"
          style={{
            background:
              "radial-gradient(ellipse 28% 82% at 43% 0%, rgba(190, 232, 211, 0.45) 0%, transparent 72%), radial-gradient(ellipse 24% 76% at 57% 0%, rgba(252, 224, 194, 0.42) 0%, transparent 72%), radial-gradient(ellipse 26% 78% at 72% 0%, rgba(200, 236, 218, 0.35) 0%, transparent 75%)",
          }}
        />

        {/* Hover-expandable left sidebar */}
        <StudentSidebar activeNav="assessment" avatarIndex={avatarIndex} />

        {/* Centered intro card */}
        <main className="relative z-10 flex flex-1 items-center justify-center overflow-y-auto px-4 py-5 sm:px-8 lg:overflow-hidden">
          <section className="animate-fade-up w-full max-w-[780px] rounded-[18px] border border-[#E9EEEC] bg-white px-6 pt-5 pb-6 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:px-9 sm:pt-6 sm:pb-7">
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-[#F2F4F3] pb-3.5">
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/icons/ai.png"
                  alt="AI Assessment"
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </span>
              <h1 className="text-[15.5px] font-semibold text-[#111715]">
                Ai Assessment
              </h1>
            </div>

            {/* Intro copy */}
            <div className="mt-5">
              <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D1111]">
                You don&apos;t need to have it all figured out.
              </h2>
              <p className="mt-1 text-[11.5px] text-[#66706C]">
                This is a starting point for understanding yourself. Take a
                breath&mdash;we&apos;ll guide you through it.
              </p>
            </div>

            {/* 3 guidance cards */}
            <div className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {/* Card 1 */}
                <div className="flex items-center justify-between gap-3 rounded-[14px] border border-[#EFEFE9] bg-[#FBFBF8] px-5 py-4">
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-bold text-[#0D1111]">
                      1. Find your strengths
                    </h3>
                    <p className="mt-2 text-[11px] leading-[1.5] text-[#66706C]">
                      See what comes naturally and what you can build on.
                    </p>
                  </div>
                  <span className="relative h-16 w-16 shrink-0">
                    <Image
                      src="/icons/dumbbell.png"
                      alt="Find your strengths"
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </span>
                </div>

                {/* Card 2 */}
                <div className="flex items-center justify-between gap-3 rounded-[14px] border border-[#EFEFE9] bg-[#FBFBF8] px-5 py-4">
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-bold text-[#0D1111]">
                      2. Discover your direction
                    </h3>
                    <p className="mt-2 text-[11px] leading-[1.5] text-[#66706C]">
                      Explore interests, courses and possibilities that fit you.
                    </p>
                  </div>
                  <span className="relative h-16 w-16 shrink-0">
                    <Image
                      src="/icons/map-direction.png"
                      alt="Discover your direction"
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </span>
                </div>
              </div>

              {/* Card 3 full width */}
              <div className="flex items-center justify-between gap-4 rounded-[14px] border border-[#EFEFE9] bg-[#FBFBF8] px-5 py-4">
                <div className="min-w-0">
                  <h3 className="text-[13.5px] font-bold text-[#0D1111]">
                    3. Make a practical plan
                  </h3>
                  <p className="mt-2 text-[11px] leading-[1.6] text-[#66706C]">
                    Turn areas to practise into manageable next steps.
                    <br />
                    Tap an answer to move on. Go back to change it. You can
                    pause whenever you need.
                  </p>
                </div>
                <span className="relative h-16 w-16 shrink-0">
                  <Image
                    src="/icons/writing-plan.png"
                    alt="Make a practical plan"
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </span>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => router.push("/student-subjects")}
                className="inline-flex h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-black/[0.12] bg-white px-5 text-[12.5px] font-semibold text-[#1D2224] shadow-[0_2px_0_rgba(0,0,0,0.06)] transition-colors hover:bg-[#F6F8F7]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                <span>Back</span>
              </button>

              <div className="w-full max-w-[330px]">
                <ContinueButton
                  title="Start Your Ai Assessment"
                  hasArrow
                  onClick={handleStart}
                />
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

