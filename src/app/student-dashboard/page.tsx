"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { YouneerLogo } from "@/components/YouneerLogo";
import {
  StudentSidebar,
  type StudentNavId,
} from "@/components/StudentSidebar";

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

export default function StudentDashboardPage() {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState<StudentNavId>("assessment");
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

  const handleOpenAssessment = (name: string) => {
    if (name === "Knowledge & Reasoning") {
      router.push("/student-subjects");
      return;
    }
    if (name === "Discover Yourself") {
      router.push("/student-discover");
      return;
    }
    toast.success(`Opening ${name}`, {
      description: "Preparing your personalized AI assessment.",
    });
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
        <StudentSidebar
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          avatarIndex={avatarIndex}
        />

        {/* Centered AI Assessment card */}
        <main className="relative z-10 flex flex-1 items-center justify-center overflow-y-auto px-4 py-6 sm:px-8 lg:overflow-hidden">
          <section className="animate-fade-up w-full max-w-[780px] rounded-[18px] border border-[#E9EEEC] bg-white px-6 pt-6 pb-8 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:px-9 sm:pt-7 sm:pb-10">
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

            {/* Intro copy */}
            <div className="mt-5">
              <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D1111]">
                A clearer picture of you.
              </h2>
              <p className="mt-1 text-[11.5px] text-[#66706C]">
                Two parts. Your own pace. Explore what you know and what matters
                to you.
              </p>
            </div>

            {/* Cards list — reserved right gutter lets floating illustrations overhang cleanly */}
            <div className="mt-6 space-y-6 sm:pr-[108px]">
              {/* Card 1: Knowledge & Reasoning */}
              <button
                type="button"
                onClick={() => handleOpenAssessment("Knowledge & Reasoning")}
                className="group relative flex h-[112px] w-full cursor-pointer items-center rounded-[12px] border border-[#F0E6D8] pl-6 pr-[136px] text-left transition-all hover:border-[#E4CDA8] hover:shadow-[0_6px_20px_rgba(180,120,40,0.08)]"
                style={{
                  background:
                    "linear-gradient(90deg, #FAF4EB 0%, #FFFFFF 52%, #FCEFD9 100%)",
                }}
              >
                {/* Text content */}
                <div className="relative z-10 min-w-0">
                  <h3 className="text-[15.5px] font-bold leading-snug text-[#0D1111]">
                    Knowledge &amp; Reasoning
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#68736E]">
                    Academic subjects and aptitude
                  </p>
                  <p className="mt-2.5 text-[11px] font-semibold text-[#1D2224]">
                    2 assessments &middot; Based on your subjects
                  </p>
                </div>

                {/* Arrow aligned at bottom-right of text column */}
                <ArrowRight
                  className="absolute right-[162px] bottom-[18px] z-10 h-4 w-4 text-[#111715] transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2}
                />

                {/* Real 3D Knowledge & Reasoning illustration */}
                <div className="pointer-events-none absolute -top-[20px] right-0 z-20 h-[132px] w-[178px] overflow-hidden rounded-br-[12px]">
                  <Image
                    src="/icons/knowledge-card.png"
                    alt="Knowledge and Reasoning"
                    fill
                    sizes="178px"
                    className="object-contain object-right-bottom"
                  />
                </div>
              </button>

              {/* Card 2: Discover Yourself */}
              <button
                type="button"
                onClick={() => handleOpenAssessment("Discover Yourself")}
                className="group relative flex h-[112px] w-full cursor-pointer items-center rounded-[12px] border border-[#F0E6D8] pl-6 pr-[136px] text-left transition-all hover:border-[#E4CDA8] hover:shadow-[0_6px_20px_rgba(180,120,40,0.08)]"
                style={{
                  background:
                    "linear-gradient(90deg, #FAF4EB 0%, #FFFFFF 52%, #FCEFD9 100%)",
                }}
              >
                {/* Text content */}
                <div className="relative z-10 min-w-0">
                  <h3 className="text-[15.5px] font-bold leading-snug text-[#0D1111]">
                    Discover Yourself
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#68736E]">
                    Interests, personality, career, learning, strengths and
                    goals
                  </p>
                  <p className="mt-2.5 text-[11px] font-semibold text-[#1D2224]">
                    6 assessments &middot; 21 questions
                  </p>
                </div>

                {/* Arrow aligned at bottom-right of text column */}
                <ArrowRight
                  className="absolute right-[162px] bottom-[18px] z-10 h-4 w-4 text-[#111715] transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2}
                />

                {/* Real 3D Discover Yourself illustration */}
                <div className="pointer-events-none absolute -top-[20px] right-0 z-20 h-[132px] w-[178px] overflow-hidden rounded-br-[12px]">
                  <Image
                    src="/icons/discover-card.png"
                    alt="Discover Yourself"
                    fill
                    sizes="178px"
                    className="object-contain object-right-bottom"
                  />
                </div>
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
