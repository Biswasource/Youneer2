"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import { YouneerLogo } from "@/components/YouneerLogo";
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

export default function StudentSubjectStatesPage() {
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

        {/* Centered card */}
        <main className="relative z-10 flex flex-1 items-center justify-center overflow-y-auto px-4 py-5 sm:px-8 lg:overflow-hidden">
          <section className="animate-fade-up w-full max-w-[660px] rounded-[18px] border border-[#E9EEEC] bg-white px-6 pt-6 pb-8 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:pt-7 sm:pb-9">
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-[#F2F4F3] pb-4">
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

            {/* Intro */}
            <div className="mt-5">
              <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D1111]">
                Subject states
              </h2>
              <p className="mt-1 text-[11.5px] text-[#66706C]">
                Interaction reference for the combined subject picker.
              </p>
            </div>

            {/* 4 state rows */}
            <div className="mt-4 space-y-2.5">
              {/* Selected */}
              <div className="flex h-[46px] w-full items-center gap-2.5 rounded-full border border-[#3CA875] bg-[#F5FCF8] px-4 text-[12.5px] font-semibold text-[#0D1111]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3DA35D] text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span>Selected &middot; Mathematics</span>
              </div>

              {/* Not selected */}
              <div className="flex h-[46px] w-full items-center rounded-full border border-transparent bg-[#F7F8F5] px-5 text-[12.5px] font-semibold text-[#1D2224]">
                Not selected &middot; Computer Science
              </div>

              {/* Hover */}
              <div className="flex h-[46px] w-full cursor-pointer items-center rounded-full border border-[#DCE5DF] bg-[#F3F6F3] px-5 text-[12.5px] font-semibold text-[#1D2224] transition-colors hover:border-[#3CA875]/70 hover:bg-[#EDF7F1]">
                Hover &middot; Ready to select
              </div>

              {/* Removed */}
              <div className="flex h-[46px] w-full cursor-pointer items-center rounded-full border border-transparent bg-[#F7F8F5] px-5 text-[12.5px] font-semibold text-[#4E5659] transition-colors hover:bg-[#EFF2EE]">
                Removed &middot; Tap to add again
              </div>
            </div>

            {/* Footer */}
            <div className="mt-10">
              <button
                type="button"
                onClick={() => router.push("/student-subjects")}
                className="inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-black/[0.12] bg-white px-5 text-[12.5px] font-semibold text-[#1D2224] shadow-[0_2px_0_rgba(0,0,0,0.06)] transition-colors hover:bg-[#F6F8F7]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                <span>Back</span>
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

