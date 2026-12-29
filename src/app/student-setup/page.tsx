"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, Paperclip, Plus, Search, XCircle } from "lucide-react";
import { toast } from "sonner";
import { YouneerLogo } from "@/components/YouneerLogo";
import { ContinueButton } from "@/components/ContinueButton";
import { Select } from "@/components/ui/select";

const STEPS = [
  { id: 1, label: "Education" },
  { id: 2, label: "Interests" },
  { id: 3, label: "Your Skills" },
  { id: 4, label: "Your Goals" },
] as const;

const EDUCATION_TYPES = [
  "Full-time",
  "Part-time",
  "Open",
  "Diploma",
  "Internship",
];

const BOARD_OPTIONS = [
  "CBSE",
  "ICSE",
  "State Board",
  "IB",
  "IGCSE",
  "University / Autonomous",
  "Other",
];

const COUNTRY_OPTIONS = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Canada",
  "Australia",
  "Singapore",
];

interface TagInputFieldProps {
  id: string;
  label: string;
  placeholder: string;
  helper: string;
  items: string[];
  max?: number;
  onAdd: (value: string) => void;
  onRemove: (value: string) => void;
}

function TagInputField({
  id,
  label,
  placeholder,
  helper,
  items,
  max = 3,
  onAdd,
  onRemove,
}: TagInputFieldProps) {
  const [value, setValue] = useState("");
  const isFull = items.length >= max;

  const commit = () => {
    const trimmed = value.trim();
    if (!trimmed || isFull || items.includes(trimmed)) return;
    onAdd(trimmed);
    setValue("");
  };

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block text-[11px] font-medium text-[#2F3537]"
      >
        {label}
      </label>

      <div className="relative flex h-[35px] w-full items-center overflow-hidden rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] transition-colors focus-within:border-[#007942]/70 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#007942]/15">
        <input
          id={id}
          type="text"
          disabled={isFull}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
            }
          }}
          placeholder={
            isFull ? "to add more, please delete some items." : placeholder
          }
          className="block h-full w-full bg-transparent pr-10 pl-3.5 text-[12.5px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] focus:outline-none disabled:cursor-not-allowed"
        />
        <button
          type="button"
          onClick={commit}
          disabled={isFull || !value.trim()}
          aria-label={`Add to ${label}`}
          className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#5B6460] transition-colors hover:text-[#007942] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </div>

      <p className="text-[10px] text-[#727C77]">{helper}</p>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1.5">
          {items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE2DF] bg-[#EFF1F0] px-3 py-1 text-[11px] font-medium text-[#1D2224]"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => onRemove(item)}
                aria-label={`Remove ${item}`}
                className="cursor-pointer text-[#6B7275] transition-colors hover:text-[#111715]"
              >
                <XCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function StudentSetupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Step 1: Education
  const [dob, setDob] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [country, setCountry] = useState("");
  const [educationType, setEducationType] = useState<string>("");
  const [schoolName, setSchoolName] = useState("");
  const [boardName, setBoardName] = useState("");
  const [subjects, setSubjects] = useState("");
  const [score, setScore] = useState("");

  // Step 2: Interests
  const [targetEducationType, setTargetEducationType] = useState<string>("");
  const [careers, setCareers] = useState<string[]>([]);
  const [targetColleges, setTargetColleges] = useState<string[]>([]);
  const [targetCourses, setTargetCourses] = useState<string[]>([]);

  // Step 3: Your Skills
  const [skills, setSkills] = useState<Array<{ name: string; score: number }>>(
    []
  );
  const [skillDraft, setSkillDraft] = useState("");
  const [certificates, setCertificates] = useState<string[]>([]);
  const [skillNote, setSkillNote] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Step 4: Your Goals
  const [studyCountry, setStudyCountry] = useState("");
  const [goalEducationType, setGoalEducationType] = useState("");
  const [fiveYearVision, setFiveYearVision] = useState("");

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    } else {
      router.push("/student-register");
    }
  };

  const handleContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 4) {
      setStep((s) => s + 1);
      return;
    }

    try {
      localStorage.setItem(
        "youneer_student_profile",
        JSON.stringify({
          dob,
          pinCode,
          country,
          educationType,
          schoolName,
          boardName,
          subjects,
          score,
          targetEducationType,
          careers,
          targetColleges,
          targetCourses,
          skills,
          certificates,
          skillNote,
          studyCountry,
          goalEducationType,
          fiveYearVision,
        })
      );
    } catch {
      // Ignore storage errors
    }
    toast.success("Profile setup complete!", {
      description: "Pick an avatar to finish your profile.",
    });
    router.push("/student-complete");
  };

  return (
    <div className="relative flex min-h-dvh w-full flex-col bg-[#FAFBF9] text-[#0D1111] lg:h-dvh lg:overflow-hidden">
      {/* Subtle soft mint/warm-peach left ambient glow matching screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 72% at 3% 44%, rgba(190, 232, 211, 0.48) 0%, rgba(242, 224, 200, 0.22) 52%, transparent 82%)",
        }}
      />

      {/* Top navbar with our Youneer logo */}
      <header className="relative z-10 flex h-[48px] shrink-0 items-center justify-between border-b border-[#E8ECEA] bg-white px-6 lg:px-8">
        <YouneerLogo className="h-[24px] w-auto" />
        <div
          aria-hidden="true"
          className="h-7 w-7 rounded-full border border-[#2F3537]/60 bg-[#D7DADA]"
        />
      </header>

      {/* Main content area */}
      <div className="relative z-10 flex flex-1 flex-col lg:min-h-0 lg:flex-row lg:overflow-hidden">
        {/* Left vertical stepper */}
        <aside className="flex shrink-0 flex-col justify-center px-6 py-4 lg:w-[220px] lg:pl-12">
          <p className="mb-3 text-[12px] font-semibold text-[#007942]">
            Student Profile
          </p>

          <nav aria-label="Profile setup steps" className="flex flex-row gap-4 overflow-x-auto lg:flex-col lg:gap-0">
            {STEPS.map((item, idx) => {
              const isCompleted = step > item.id;
              const isActive = step === item.id;
              const isLast = idx === STEPS.length - 1;

              return (
                <div key={item.id} className="flex items-start lg:flex-col">
                  <button
                    type="button"
                    onClick={() => setStep(item.id)}
                    className="flex cursor-pointer items-center gap-2.5 text-left whitespace-nowrap focus:outline-none"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-semibold transition-colors ${
                        isActive || isCompleted
                          ? "bg-[#065F3B] text-white"
                          : "bg-[#EAEFED] text-[#8E9699]"
                      }`}
                    >
                      {isActive || isCompleted ? (
                        <Check className="h-3 w-3" strokeWidth={3} />
                      ) : (
                        item.id
                      )}
                    </span>
                    <span
                      className={`text-[12.5px] transition-colors ${
                        isActive
                          ? "font-semibold text-[#065F3B]"
                          : isCompleted
                          ? "font-medium text-[#1D2224]"
                          : "font-medium text-[#8E9699]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="ml-[9.5px] hidden h-5 w-px bg-[#D2DCD7] lg:block"
                    />
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Centered form area */}
        <main className="flex flex-1 items-start justify-center px-4 py-3 sm:px-5 lg:items-center lg:overflow-hidden lg:pr-24">
          <form
            onSubmit={handleContinue}
            className="w-full max-w-[490px] space-y-2.5"
          >
            {/* Step 1: Education */}
            {step === 1 && (
              <>
                <h1 className="text-[23px] font-bold leading-tight tracking-[-0.025em] text-[#0D1111]">
                  Let&apos;s Get You <span aria-hidden="true">👀</span>
                </h1>

                {/* Row 1: Date of Birth, Pin Code, Country */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="space-y-0.5">
                    <label
                      htmlFor="setup-dob"
                      className="block text-[11px] font-medium text-[#2F3537]"
                    >
                      Date of Birth
                    </label>
                    <input
                      id="setup-dob"
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="block h-[35px] w-full rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] px-2.5 text-[11.5px] text-[#0D1111] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
                    />
                    <p className="text-[9.5px] text-[#727C77]">
                      Select your date of birth.
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <label
                      htmlFor="setup-pincode"
                      className="block text-[11px] font-medium text-[#2F3537]"
                    >
                      Pin Code
                    </label>
                    <input
                      id="setup-pincode"
                      type="text"
                      inputMode="numeric"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="000000"
                      className="block h-[35px] w-full rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] px-3 text-[12px] text-[#0D1111] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
                    />
                    <p className="text-[9.5px] text-[#727C77]">
                      Enter your postal code.
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <label
                      htmlFor="setup-country"
                      className="block text-[11px] font-medium text-[#2F3537]"
                    >
                      Country
                    </label>
                    <Select
                      id="setup-country"
                      value={country}
                      onValueChange={setCountry}
                      placeholder="Select"
                      options={COUNTRY_OPTIONS.map((c) => ({
                        value: c,
                        label: c,
                      }))}
                    />
                    <p className="text-[9.5px] text-[#727C77]">
                      Select your country.
                    </p>
                  </div>
                </div>

                {/* Education Details */}
                <div className="space-y-2.5 pt-0.5">
                  <h2 className="text-[13px] font-semibold text-[#111715]">
                    Education Details
                  </h2>

                  {/* Education Types chips */}
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-[#2F3537]">
                      Education Types <span className="text-red-500">*</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {EDUCATION_TYPES.map((type) => {
                        const active = educationType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEducationType(type)}
                            className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                              active
                                ? "border-[#007942] bg-[#E8F6EF] text-[#065F3B]"
                                : "border-[#DFE4E2] bg-[#F1F3F2] text-[#66706C] hover:border-[#007942]/50"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* School Name? */}
                  <div className="space-y-0.5">
                    <label
                      htmlFor="setup-school"
                      className="block text-[11px] font-medium text-[#2F3537]"
                    >
                      School Name?
                    </label>
                    <div className="relative">
                      <input
                        id="setup-school"
                        type="text"
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="add college name"
                        className="block h-[35px] w-full rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] pr-10 pl-3.5 text-[12px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
                      />
                      <Search
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#303638]"
                        strokeWidth={1.9}
                      />
                    </div>
                    <p className="text-[9.5px] text-[#727C77]">
                      Enter your school or college name.
                    </p>
                  </div>

                  {/* Board Name */}
                  <div className="space-y-0.5">
                    <label
                      htmlFor="setup-board"
                      className="block text-[11px] font-medium text-[#2F3537]"
                    >
                      Board Name
                    </label>
                    <Select
                      id="setup-board"
                      value={boardName}
                      onValueChange={setBoardName}
                      placeholder="add board name"
                      placeholderItalic
                      options={BOARD_OPTIONS.map((b) => ({
                        value: b,
                        label: b,
                      }))}
                    />
                    <p className="text-[9.5px] text-[#727C77]">
                      Select your education board.
                    </p>
                  </div>

                  {/* Subjects & Academic Score */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="space-y-0.5">
                      <label
                        htmlFor="setup-subjects"
                        className="block text-[11px] font-medium text-[#2F3537]"
                      >
                        Add Your Subjects
                      </label>
                      <input
                        id="setup-subjects"
                        type="text"
                        value={subjects}
                        onChange={(e) => setSubjects(e.target.value)}
                        placeholder="add subjects"
                        className="block h-[35px] w-full rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] px-3.5 text-[12px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
                      />
                      <p className="text-[9.5px] text-[#727C77]">
                        Choose a subject to continue.
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <label
                        htmlFor="setup-score"
                        className="block text-[11px] font-medium text-[#2F3537]"
                      >
                        Academic Score
                      </label>
                      <input
                        id="setup-score"
                        type="text"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        placeholder="cgpa/percentage"
                        className="block h-[35px] w-full rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] px-3.5 text-[12px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
                      />
                      <p className="text-[9.5px] text-[#727C77]">
                        Enter your latest academic score.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Step 2: Interests */}
            {step === 2 && (
              <div className="space-y-3">
                <h1 className="text-[23px] font-bold leading-tight tracking-[-0.025em] text-[#0D1111]">
                  Let&apos;s Explore Your Curiosity.{" "}
                  <span aria-hidden="true">🧐</span>
                </h1>

                {/* Education type preference */}
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-[#2F3537]">
                    Education Types <span className="text-red-500">*</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {EDUCATION_TYPES.map((type) => {
                      const active = targetEducationType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setTargetEducationType(active ? "" : type)
                          }
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                            active
                              ? "border-[#2F3537]/60 bg-white text-[#0D1111]"
                              : "border-[#DFE4E2] bg-[#F1F3F2] text-[#66706C] hover:border-[#2F3537]/40"
                          }`}
                        >
                          <span>{type}</span>
                          {active && (
                            <XCircle className="h-3.5 w-3.5 text-[#5B6460]" strokeWidth={1.8} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Top 3 careers */}
                <TagInputField
                  id="setup-careers"
                  label="What do you want to become? (Top 3)"
                  placeholder="add"
                  helper="Check this information before continuing."
                  items={careers}
                  onAdd={(val) => setCareers((prev) => [...prev, val])}
                  onRemove={(val) =>
                    setCareers((prev) => prev.filter((item) => item !== val))
                  }
                />

                {/* Top 3 colleges/universities */}
                <TagInputField
                  id="setup-colleges"
                  label="Any College or University do you want to go? (Any 3)"
                  placeholder="add college or university"
                  helper="Enter your school or college name."
                  items={targetColleges}
                  onAdd={(val) => setTargetColleges((prev) => [...prev, val])}
                  onRemove={(val) =>
                    setTargetColleges((prev) =>
                      prev.filter((item) => item !== val)
                    )
                  }
                />

                {/* Top 3 courses/degrees */}
                <TagInputField
                  id="setup-courses"
                  label="Any course or degree in your mind? (Any 3)"
                  placeholder="add course or degree"
                  helper="Check this information before continuing."
                  items={targetCourses}
                  onAdd={(val) => setTargetCourses((prev) => [...prev, val])}
                  onRemove={(val) =>
                    setTargetCourses((prev) =>
                      prev.filter((item) => item !== val)
                    )
                  }
                />
              </div>
            )}

            {/* Step 3: Your Skills */}
            {step === 3 && (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h1 className="text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-[#0D1111]">
                    Now, Let&apos;s Discover What You&apos;re Great At.
                  </h1>
                  <span className="shrink-0 text-[20px]" aria-hidden="true">
                    🤔
                  </span>
                </div>

                {/* Top 5 skills with interactive 1–10 proficiency meter */}
                <div className="space-y-1">
                  <label
                    htmlFor="setup-skills"
                    className="block text-[11px] font-medium text-[#2F3537]"
                  >
                    What skills do you already have? (Top 5)
                  </label>
                  <div className="relative flex h-[35px] w-full items-center overflow-hidden rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] transition-colors focus-within:border-[#007942]/70 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#007942]/15">
                    <input
                      id="setup-skills"
                      type="text"
                      disabled={skills.length >= 5}
                      value={skillDraft}
                      onChange={(e) => setSkillDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          const trimmed = skillDraft.trim();
                          if (
                            !trimmed ||
                            skills.length >= 5 ||
                            skills.some(
                              (s) =>
                                s.name.toLowerCase() === trimmed.toLowerCase()
                            )
                          ) {
                            return;
                          }
                          setSkills((prev) => [
                            ...prev,
                            { name: trimmed, score: 7 },
                          ]);
                          setSkillDraft("");
                        }
                      }}
                      placeholder={
                        skills.length >= 5
                          ? "to add more, please delete some items."
                          : "add your skills"
                      }
                      className="block h-full w-full bg-transparent pr-10 pl-3.5 text-[12.5px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] focus:outline-none disabled:cursor-not-allowed"
                    />
                    <button
                      type="button"
                      disabled={skills.length >= 5 || !skillDraft.trim()}
                      onClick={() => {
                        const trimmed = skillDraft.trim();
                        if (
                          !trimmed ||
                          skills.length >= 5 ||
                          skills.some(
                            (s) =>
                              s.name.toLowerCase() === trimmed.toLowerCase()
                          )
                        ) {
                          return;
                        }
                        setSkills((prev) => [
                          ...prev,
                          { name: trimmed, score: 7 },
                        ]);
                        setSkillDraft("");
                      }}
                      aria-label="Add skill"
                      className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#5B6460] transition-colors hover:text-[#007942] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.2} />
                    </button>
                  </div>
                  <p className="text-[10px] text-[#727C77]">
                    Check this information before continuing.
                  </p>

                  {skills.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {skills.map((skill, idx) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between gap-3 text-[12px]"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="truncate font-medium text-[#1D2224]">
                              {idx + 1}. {skill.name}
                            </span>
                            <span className="inline-flex shrink-0 items-center rounded-[5px] border border-[#CFD6D2] bg-white px-1.5 py-0.5 text-[10.5px] text-[#4E5659]">
                              <input
                                type="number"
                                min={0}
                                max={10}
                                step={0.5}
                                value={skill.score}
                                onChange={(e) => {
                                  const raw = parseFloat(e.target.value);
                                  const nextScore = Number.isNaN(raw)
                                    ? 0
                                    : Math.min(10, Math.max(0, raw));
                                  setSkills((prev) =>
                                    prev.map((item) =>
                                      item.name === skill.name
                                        ? { ...item, score: nextScore }
                                        : item
                                    )
                                  );
                                }}
                                aria-label={`${skill.name} score out of 10`}
                                className="w-[26px] bg-transparent text-center font-semibold text-[#111715] focus:outline-none"
                              />
                              <span className="border-l border-[#DDE2DF] pl-1 text-[#7A847F]">
                                10
                              </span>
                            </span>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {/* 10-segment clickable meter */}
                            <div
                              className="flex items-center gap-[3px]"
                              role="group"
                              aria-label={`Set ${skill.name} rating`}
                            >
                              {Array.from({ length: 10 }, (_, segIdx) => {
                                const level = segIdx + 1;
                                const filled = skill.score >= level - 0.25;
                                return (
                                  <button
                                    key={level}
                                    type="button"
                                    onClick={() =>
                                      setSkills((prev) =>
                                        prev.map((item) =>
                                          item.name === skill.name
                                            ? { ...item, score: level }
                                            : item
                                        )
                                      )
                                    }
                                    aria-label={`Set ${skill.name} to ${level} out of 10`}
                                    className={`h-3 w-[4px] cursor-pointer rounded-full transition-colors ${
                                      filled
                                        ? "bg-[#067A4B]"
                                        : "bg-[#E2E9E5] hover:bg-[#B8D7C8]"
                                    }`}
                                  />
                                );
                              })}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setSkills((prev) =>
                                  prev.filter(
                                    (item) => item.name !== skill.name
                                  )
                                )
                              }
                              aria-label={`Remove ${skill.name}`}
                              className="cursor-pointer text-[#6B7275] transition-colors hover:text-[#111715]"
                            >
                              <XCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Certification upload (max 3) */}
                <div className="space-y-1">
                  <label
                    htmlFor="setup-certifications"
                    className="block text-[11px] font-medium text-[#2F3537]"
                  >
                    Do you have any certification? (Add 3 certificate)
                  </label>
                  <input
                    ref={fileInputRef}
                    id="setup-certifications"
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    multiple
                    disabled={certificates.length >= 3}
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? []);
                      if (files.length === 0) return;
                      setCertificates((prev) => {
                        const remaining = 3 - prev.length;
                        const names = files
                          .map((f) => f.name)
                          .filter((name) => !prev.includes(name))
                          .slice(0, remaining);
                        return [...prev, ...names];
                      });
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={certificates.length >= 3}
                    onClick={() => fileInputRef.current?.click()}
                    className="relative flex h-[40px] w-full cursor-pointer items-center justify-between rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] px-3.5 text-left text-[12.5px] transition-colors hover:border-[#007942]/50 disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    <span className="italic text-[#9DA5A9]">
                      {certificates.length >= 3
                        ? "to add more, please delete some items."
                        : "upload"}
                    </span>
                    <Paperclip
                      className="h-4 w-4 shrink-0 text-[#5B6460]"
                      strokeWidth={1.9}
                    />
                  </button>
                  <p className="text-[10px] text-[#727C77]">
                    Check this information before continuing.
                  </p>

                  {certificates.length > 0 && (
                    <div className="space-y-1.5 pt-1.5">
                      {certificates.map((fileName, idx) => (
                        <div
                          key={fileName}
                          className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-[#1D2224]"
                        >
                          <span className="truncate">
                            {idx + 1}. {fileName}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setCertificates((prev) =>
                                prev.filter((item) => item !== fileName)
                              )
                            }
                            aria-label={`Remove ${fileName}`}
                            className="shrink-0 cursor-pointer text-[#6B7275] transition-colors hover:text-[#111715]"
                          >
                            <XCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Interesting part of skills */}
                <div className="space-y-1">
                  <label
                    htmlFor="setup-skill-note"
                    className="block text-[11px] font-medium text-[#2F3537]"
                  >
                    Tell me your interesting part of your any skills?
                  </label>
                  <input
                    id="setup-skill-note"
                    type="text"
                    value={skillNote}
                    onChange={(e) => setSkillNote(e.target.value)}
                    placeholder="type..."
                    className="block h-[40px] w-full rounded-[7px] border border-[#DFE4E2] bg-[#F1F3F2] px-3.5 text-[12.5px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
                  />
                  <p className="text-[10px] text-[#727C77]">
                    Check this information before continuing.
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Your Goals */}
            {step === 4 && (
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <h1 className="text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-[#0D1111]">
                    Where Do You Want Your Journey To Take You?
                  </h1>
                  <span className="shrink-0 text-[20px]" aria-hidden="true">
                    🚀
                  </span>
                </div>

                {/* Study destination country */}
                <div className="space-y-1">
                  <label
                    htmlFor="setup-study-country"
                    className="block text-[11px] font-medium text-[#2F3537]"
                  >
                    Which country you want to go for studies?
                  </label>
                  <Select
                    id="setup-study-country"
                    value={studyCountry}
                    onValueChange={setStudyCountry}
                    placeholder="add country"
                    placeholderItalic
                    options={COUNTRY_OPTIONS.map((c) => ({
                      value: c,
                      label: c,
                    }))}
                  />
                  <p className="text-[9.5px] text-[#727C77]">
                    Select your country.
                  </p>
                </div>

                {/* Education type */}
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-[#2F3537]">
                    What education type you&apos;re looking for?{" "}
                    <span className="text-red-500">*</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {EDUCATION_TYPES.map((type) => {
                      const active = goalEducationType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setGoalEducationType(active ? "" : type)
                          }
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                            active
                              ? "border-[#007942] bg-white text-[#007942]"
                              : "border-[#DFE4E2] bg-[#F1F3F2] text-[#66706C] hover:border-[#007942]/50"
                          }`}
                        >
                          <span>{type}</span>
                          {active && (
                            <XCircle
                              className="h-3.5 w-3.5 text-[#007942]"
                              strokeWidth={1.8}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5-year vision */}
                <div className="space-y-1">
                  <label
                    htmlFor="setup-five-year"
                    className="block text-[11px] font-medium text-[#2F3537]"
                  >
                    Where do you see yourself in 5 years?
                  </label>
                  <input
                    id="setup-five-year"
                    type="text"
                    value={fiveYearVision}
                    onChange={(e) => setFiveYearVision(e.target.value)}
                    placeholder="type..."
                    className={`block h-[35px] w-full rounded-[7px] border px-3.5 text-[12px] text-[#0D1111] placeholder:italic placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15 ${
                      fiveYearVision.trim()
                        ? "border-black/[0.32] bg-white"
                        : "border-[#DFE4E2] bg-[#F1F3F2]"
                    }`}
                  />
                  <p className="text-[9.5px] text-[#727C77]">
                    Check this information before continuing.
                  </p>
                </div>

                <p className="pt-1 text-[13.5px] font-bold text-[#0D1111]">
                  One Step Closer To Awesome! <span aria-hidden="true">🤩</span>
                </p>
              </div>
            )}

            {/* Footer action buttons */}
            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-black/[0.12] bg-white px-5 text-[12.5px] font-semibold text-[#1D2224] shadow-[0_2px_0_rgba(0,0,0,0.06)] transition-colors hover:bg-[#F6F8F7]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                <span>Back</span>
              </button>

              <div className="flex-1">
                <ContinueButton
                  type="submit"
                  title={step === 4 ? "Finish Setup" : "Continue"}
                />
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
