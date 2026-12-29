"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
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

interface SubjectItem {
  id: string;
  name: string;
  selected: boolean;
}

const INITIAL_SUBJECTS: SubjectItem[] = [
  { id: "math", name: "Mathematics", selected: false },
  { id: "physics", name: "Physics", selected: false },
  { id: "chemistry", name: "Chemistry", selected: false },
  { id: "cs", name: "Computer Science", selected: false },
];

export default function StudentSubjectsPage() {
  const router = useRouter();
  const [avatarIndex, setAvatarIndex] = useState(14);
  const [subjects, setSubjects] = useState<SubjectItem[]>(INITIAL_SUBJECTS);
  const [addingCustom, setAddingCustom] = useState(false);
  const [customSubject, setCustomSubject] = useState("");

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

  const toggleSubject = (id: string) => {
    setSubjects((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleAddCustom = () => {
    const trimmed = customSubject.trim();
    if (!trimmed) return;
    if (subjects.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      toast.error("Subject is already in your list.");
      return;
    }
    setSubjects((prev) => [
      ...prev,
      { id: `${Date.now()}`, name: trimmed, selected: true },
    ]);
    setCustomSubject("");
    setAddingCustom(false);
  };

  const handleConfirm = () => {
    const selectedList = subjects.filter((s) => s.selected).map((s) => s.name);
    if (selectedList.length === 0) {
      toast.error("Please select at least one subject to continue.");
      return;
    }
    try {
      localStorage.setItem(
        "youneer_assessment_subjects",
        JSON.stringify(selectedList)
      );
    } catch {
      // Ignore storage errors
    }
    toast.success("Subjects confirmed!", {
      description: `${selectedList.length} subject${
        selectedList.length > 1 ? "s" : ""
      } selected for your assessment.`,
    });
    router.push("/student-assessment-intro");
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

      {/* Body with slim icon rail + main workspace */}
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

        {/* Centered Select Subjects card */}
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
                Select Subjects
              </h1>
            </div>

            {/* Two-column body */}
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[0.95fr_1.05fr] md:gap-8">
              {/* Left info column */}
              <div>
                <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D1111]">
                  Make this assessment yours.
                </h2>
                <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#66706C]">
                  We&apos;ve selected your profile subjects. Add or remove a
                  subject before you begin.
                </p>
                <p className="mt-2.5 text-[11.5px] font-medium text-[#007942]">
                  Grade 9 &middot; CBSE &middot; Science
                </p>
              </div>

              {/* Right subject selection column */}
              <div className="space-y-2.5">
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    type="button"
                    onClick={() => toggleSubject(subject.id)}
                    className={`flex h-[42px] w-full cursor-pointer items-center justify-between rounded-[12px] border px-3.5 text-left transition-colors ${
                      subject.selected
                        ? "border-[#3CA875] bg-[#F5FCF8] hover:bg-[#ECF8F1]"
                        : "border-transparent bg-[#F7F8F5] hover:bg-[#EFF2EE]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {subject.selected && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3DA35D] text-white">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      )}
                      <span
                        className={`text-[12.5px] font-semibold ${
                          subject.selected ? "text-[#0D1111]" : "text-[#1D2224]"
                        }`}
                      >
                        {subject.name}
                      </span>
                    </span>

                    {subject.selected ? (
                      <Minus
                        className="h-4 w-4 text-[#2F3537]"
                        strokeWidth={2}
                      />
                    ) : (
                      <Plus
                        className="h-4 w-4 text-[#2F3537]"
                        strokeWidth={2}
                      />
                    )}
                  </button>
                ))}

                {/* Add Subjects box */}
                {addingCustom ? (
                  <div className="flex h-[44px] items-center gap-2 rounded-[12px] border border-[#007942]/50 bg-white px-3">
                    <input
                      type="text"
                      autoFocus
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddCustom();
                        } else if (e.key === "Escape") {
                          setAddingCustom(false);
                          setCustomSubject("");
                        }
                      }}
                      placeholder="Enter subject name..."
                      className="h-full flex-1 bg-transparent text-[12px] text-[#0D1111] placeholder:text-[#9DA5A9] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustom}
                      className="cursor-pointer rounded-[6px] bg-[#007942] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#006637]"
                    >
                      Add
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAddingCustom(true)}
                    className="flex h-[56px] w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[12px] bg-[#F7F8F5] text-[11.5px] font-semibold text-[#1D2224] transition-colors hover:bg-[#EFF2EE]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} />
                    <span>Add Subjects</span>
                  </button>
                )}

                <div className="space-y-1 pt-0.5 text-[10.5px] text-[#66706C]">
                  <p>Language and reasoning are included for everyone.</p>
                  <p>These choices only change your assessment.</p>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => router.push("/student-dashboard")}
                className="inline-flex h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-black/[0.12] bg-white px-5 text-[12.5px] font-semibold text-[#1D2224] shadow-[0_2px_0_rgba(0,0,0,0.06)] transition-colors hover:bg-[#F6F8F7]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                <span>Back</span>
              </button>

              <div className="w-full max-w-[300px]">
                <ContinueButton
                  title="Confirm"
                  hasArrow
                  onClick={handleConfirm}
                />
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

