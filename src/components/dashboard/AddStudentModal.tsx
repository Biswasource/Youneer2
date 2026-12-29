"use client";

import React, { useState } from "react";
import { ChevronDown, Send, X } from "lucide-react";

const GRADE_OPTIONS = [
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];

export interface NewStudentInput {
  name: string;
  email: string;
  grade: string;
  schoolId?: string;
}

interface AddStudentModalProps {
  open: boolean;
  onClose: () => void;
  onAddStudent: (student: NewStudentInput) => void;
}

export function AddStudentModal({
  open,
  onClose,
  onAddStudent,
}: AddStudentModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [schoolId, setSchoolId] = useState("");

  if (!open) return null;

  const resetAndClose = () => {
    setName("");
    setEmail("");
    setGrade("");
    setSchoolId("");
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !grade) return;

    onAddStudent({
      name: name.trim(),
      email: email.trim(),
      grade,
      schoolId: schoolId.trim() || undefined,
    });
    resetAndClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 px-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-student-title"
      onClick={resetAndClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-[460px] flex-col rounded-[18px] bg-white px-7 py-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="add-student-title"
              className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#0D1111]"
            >
              Add a student
            </h2>
            <p className="mt-1 text-[12.5px] text-[#66706C]">
              Add their details to invite them to your school.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-md p-1 text-[#5B6460] transition-colors hover:bg-[#F2F5F3] hover:text-[#111715]"
          >
            <X className="h-5 w-5" strokeWidth={1.9} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-5 flex flex-col overflow-y-auto"
        >
          <div className="space-y-4">
            {/* Full name */}
            <div className="space-y-1.5">
              <label
                htmlFor="student-full-name"
                className="block text-[12px] font-semibold text-[#1D2224]"
              >
                Full name
              </label>
              <input
                id="student-full-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="block h-[42px] w-full rounded-[8px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
            </div>

            {/* Email address */}
            <div className="space-y-1.5">
              <label
                htmlFor="student-email"
                className="block text-[12px] font-semibold text-[#1D2224]"
              >
                Email address
              </label>
              <input
                id="student-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@school.edu"
                className="block h-[42px] w-full rounded-[8px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
            </div>

            {/* Grade / class */}
            <div className="space-y-1.5">
              <label
                htmlFor="student-grade"
                className="block text-[12px] font-semibold text-[#1D2224]"
              >
                Grade / class
              </label>
              <div className="relative">
                <select
                  id="student-grade"
                  required
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className={`block h-[42px] w-full appearance-none rounded-[8px] border border-[#E2E7EA] bg-white pr-10 pl-3.5 text-[13px] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15 ${
                    grade ? "text-[#0D1111]" : "text-[#9DA5A9]"
                  }`}
                >
                  <option value="" disabled>
                    Select grade
                  </option>
                  {GRADE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0D1111]">
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7A8488]"
                  strokeWidth={1.9}
                />
              </div>
            </div>

            {/* School ID (optional) */}
            <div className="space-y-1.5">
              <label
                htmlFor="student-school-id"
                className="block text-[12px] font-semibold text-[#1D2224]"
              >
                School ID (optional)
              </label>
              <input
                id="student-school-id"
                type="text"
                value={schoolId}
                onChange={(e) => setSchoolId(e.target.value)}
                placeholder="Enter ID"
                className="block h-[42px] w-full rounded-[8px] border border-[#E2E7EA] bg-white px-3.5 text-[13px] text-[#0D1111] placeholder:text-[#9DA5A9] transition-colors focus:border-[#007942]/70 focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
              />
            </div>

            <p className="pt-1 text-[12px] text-[#66706C]">
              An email invitation will be sent to this address.
            </p>
          </div>

          {/* Footer actions */}
          <div className="mt-6 flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={resetAndClose}
              className="inline-flex h-[42px] min-w-[128px] cursor-pointer items-center justify-center rounded-[8px] border border-[#DCE3DF] bg-white px-5 text-[13px] font-semibold text-[#007942] transition-colors hover:bg-[#F3F8F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#007942] px-5 text-[13px] font-semibold text-white shadow-[0_1px_2px_rgba(0,121,66,0.18)] transition-colors hover:bg-[#006637] active:bg-[#00542d]"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>Send invitation</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

