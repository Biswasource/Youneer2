"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { toast } from "sonner";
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

interface QuizQuestion {
  id: number;
  question: string;
  shortTitle: string;
  meta: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; text: string }>;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "If f(x) = 2x² − 3x + 1, what is f(−2)?",
    shortTitle: "If f(x) = 2x² − 3x + 1, what is f(−2)?",
    meta: "Mathematics · Grade 9 · Functions",
    options: [
      { key: "A", text: "3" },
      { key: "B", text: "7" },
      { key: "C", text: "15" },
      { key: "D", text: "21" },
    ],
  },
  {
    id: 2,
    question: "Solve 3x + 7 = 22. What is x?",
    shortTitle: "Solve 3x + 7 = 22. What is x?",
    meta: "Mathematics · Grade 9 · Algebra",
    options: [
      { key: "A", text: "3" },
      { key: "B", text: "5" },
      { key: "C", text: "7" },
      { key: "D", text: "9" },
    ],
  },
  {
    id: 3,
    question:
      "A 2 kg object accelerates at 3 m/s². What net force acts on it?",
    shortTitle: "A 2 kg object accelerates at 3 m/s². What net force acts on it?",
    meta: "Physics · Grade 9 · Forces & Motion",
    options: [
      { key: "A", text: "1.5 N" },
      { key: "B", text: "5 N" },
      { key: "C", text: "6 N" },
      { key: "D", text: "9 N" },
    ],
  },
  {
    id: 4,
    question:
      "A car speeds up from 10 m/s to 20 m/s in 5 seconds. What is its acceleration?",
    shortTitle: "A car speeds up from 10 m/s to 20 m/s in 5 seconds. What is its...",
    meta: "Physics · Grade 9 · Kinematics",
    options: [
      { key: "A", text: "1 m/s²" },
      { key: "B", text: "2 m/s²" },
      { key: "C", text: "4 m/s²" },
      { key: "D", text: "5 m/s²" },
    ],
  },
  {
    id: 5,
    question:
      "How many moles are in 18 g of water? (Molar mass: 18 g/mol)",
    shortTitle: "How many moles are in 18 g of water? (Molar mass: 18 g/mol)",
    meta: "Chemistry · Grade 9 · Mole Concept",
    options: [
      { key: "A", text: "0.5 mol" },
      { key: "B", text: "1 mol" },
      { key: "C", text: "2 mol" },
      { key: "D", text: "18 mol" },
    ],
  },
  {
    id: 6,
    question: "Which bond forms when two atoms share a pair of electrons?",
    shortTitle: "Which bond forms when two atoms share a pair of electrons?",
    meta: "Chemistry · Grade 9 · Chemical Bonding",
    options: [
      { key: "A", text: "Ionic bond" },
      { key: "B", text: "Covalent bond" },
      { key: "C", text: "Metallic bond" },
      { key: "D", text: "Hydrogen bond" },
    ],
  },
  {
    id: 7,
    question: "A study finds an association. What can we safely conclude?",
    shortTitle: "A study finds an association. What can we safely conclude?",
    meta: "Reasoning · Everyday Understanding",
    options: [
      { key: "A", text: "One definitely causes the other" },
      { key: "B", text: "They tend to occur together" },
      { key: "C", text: "There is no relationship" },
      { key: "D", text: "The study must be flawed" },
    ],
  },
  {
    id: 8,
    question: "All squares are rectangles. Which statement must be true?",
    shortTitle: "All squares are rectangles. Which statement must be true?",
    meta: "Reasoning · Logic",
    options: [
      { key: "A", text: "All rectangles are squares" },
      { key: "B", text: "A shape that is not a rectangle cannot be a square" },
      { key: "C", text: "Some squares have curved sides" },
      { key: "D", text: "No rectangle has four equal sides" },
    ],
  },
];

export default function StudentQuizPage() {
  const router = useRouter();
  const [avatarIndex, setAvatarIndex] = useState(14);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, "A" | "B" | "C" | "D">>({});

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

  const currentQuestion = QUESTIONS[currentIdx];
  const selectedOption = answers[currentQuestion.id];

  const handleSelectOption = (key: "A" | "B" | "C" | "D") => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: key }));

    if (currentIdx < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentIdx((idx) => Math.min(QUESTIONS.length - 1, idx + 1));
      }, 320);
    } else {
      toast.success("Academic assessment complete!", {
        description: "All 8 questions answered. Great job!",
      });
    }
  };

  const handlePause = () => {
    toast.success("Assessment paused", {
      description: "Your progress has been saved.",
    });
    router.push("/student-dashboard");
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#FAFBF9] text-[#0D1111] lg:h-dvh lg:overflow-hidden">
      {/* Top navbar */}
      <header className="relative z-20 flex h-[50px] shrink-0 items-center justify-between border-b border-[#E9EEEC] bg-white px-5">
        <YouneerLogo className="h-[24px] w-auto" />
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

        {/* Main quiz area */}
        <main className="relative z-10 flex flex-1 items-center justify-center overflow-y-auto px-4 py-4 sm:px-6 lg:overflow-hidden">
          <div className="flex w-full max-w-[1040px] items-start justify-center gap-5">
            {/* Left question navigator card */}
            <aside className="hidden w-[228px] shrink-0 flex-col rounded-[16px] border border-[#E9EEEC] bg-white p-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:flex">
              <p className="mb-2.5 px-1 text-[11px] font-semibold text-[#303638]">
                Academic &middot; {QUESTIONS.length} questions
              </p>

              <div className="space-y-1.5">
                {QUESTIONS.map((q, idx) => {
                  const isActive = idx === currentIdx;
                  const isAnswered = Boolean(answers[q.id]);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`flex w-full cursor-pointer items-start gap-2 rounded-[10px] border px-2 py-2 text-left transition-colors ${
                        isActive
                          ? "border-[#065F3B] bg-white shadow-sm"
                          : isAnswered
                          ? "border-transparent bg-[#DDF3F6] hover:bg-[#CFECEF]"
                          : "border-transparent bg-transparent hover:bg-[#F4F7F5]"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                          isActive
                            ? "bg-[#EFF5F2] text-[#065F3B]"
                            : isAnswered
                            ? "bg-white text-[#0D1111]"
                            : "bg-[#F1F3F2] text-[#66706C]"
                        }`}
                      >
                        {q.id}
                      </span>
                      <span
                        className={`line-clamp-2 text-[10px] leading-[1.35] ${
                          isActive || isAnswered
                            ? "font-medium text-[#111715]"
                            : "text-[#66706C]"
                        }`}
                      >
                        {q.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right question column */}
            <div className="flex w-full max-w-[700px] flex-1 flex-col">
              {/* Top pill switcher */}
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#065F3B]/70 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#111715] shadow-xs">
                  <span className="relative h-4 w-4 shrink-0">
                    <Image
                      src="/icons/knowledge-doc.png"
                      alt=""
                      fill
                      sizes="16px"
                      className="object-contain"
                    />
                  </span>
                  <span>Knowledge &amp; reasoning</span>
                </span>
                <button
                  type="button"
                  onClick={() => router.push("/student-discover")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ECEEEB] px-3.5 py-1.5 text-[11px] font-medium text-[#5B6460] transition-colors hover:bg-[#E2E6E1]"
                >
                  <span className="relative h-4 w-4 shrink-0">
                    <Image
                      src="/icons/discover-icon.png"
                      alt=""
                      fill
                      sizes="16px"
                      className="object-contain"
                    />
                  </span>
                  <span>Discover Yourself</span>
                </button>
              </div>

              {/* Elevated quiz question card */}
              <section
                key={currentQuestion.id}
                className="animate-fade-up w-full rounded-[18px] border border-[#E9EEEC] bg-white px-6 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-6"
              >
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
                  <div className="leading-tight">
                    <p className="text-[10.5px] font-medium text-[#66706C]">
                      Academics
                    </p>
                    <h1 className="text-[16px] font-bold text-[#0D1111]">
                      Knowledge &amp; Reasoning.
                    </h1>
                  </div>
                </div>

                {/* Question text */}
                <div className="mt-4">
                  <h2 className="text-[18px] font-bold leading-snug tracking-[-0.02em] text-[#0D1111] sm:text-[19px]">
                    {currentQuestion.id}. {currentQuestion.question}
                  </h2>
                  <p className="mt-1 text-[11.5px] font-medium text-[#007942]">
                    {currentQuestion.meta}
                  </p>
                  <p className="mt-3 text-[11px] text-[#66706C]">
                    Tap an answer to move on
                  </p>
                </div>

                {/* Answer options */}
                <div className="mt-3 space-y-2.5">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selectedOption === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => handleSelectOption(opt.key)}
                        className={`flex h-[46px] w-full cursor-pointer items-center justify-between rounded-full border px-3.5 text-left transition-all ${
                          isSelected
                            ? "border-[#065F3B] bg-white shadow-xs"
                            : "border-[#EFEFE9] bg-[#F8F8F4] hover:border-[#3CA875]/60 hover:bg-[#F3FAF6]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                              isSelected
                                ? "bg-[#EFF5F2] text-[#065F3B]"
                                : "bg-white text-[#4E5659]"
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-[12.5px] font-semibold text-[#111715]">
                            {opt.text}
                          </span>
                        </span>

                        {isSelected && (
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0A7C49] text-white">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePause}
                    className="cursor-pointer text-[11.5px] font-semibold text-[#065F3B] transition-opacity hover:underline"
                  >
                    Pause assessment
                  </button>
                  <span className="text-[11px] text-[#727C77]">
                    {currentIdx + 1} / {QUESTIONS.length}
                  </span>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

