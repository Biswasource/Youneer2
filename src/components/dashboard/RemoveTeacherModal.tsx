"use client";

import React from "react";
import { Trash2, X } from "lucide-react";

interface RemoveTeacherModalProps {
  open: boolean;
  teacherName?: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function RemoveTeacherModal({
  open,
  teacherName,
  onClose,
  onConfirm,
}: RemoveTeacherModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 px-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="remove-teacher-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] rounded-[18px] bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <h2
            id="remove-teacher-title"
            className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#0D1111]"
          >
            Remove teacher
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-md p-1 text-[#5B6460] transition-colors hover:bg-[#F2F5F3] hover:text-[#111715]"
          >
            <X className="h-5 w-5" strokeWidth={1.9} />
          </button>
        </div>

        {/* Content */}
        <div className="mt-5">
          <p className="text-[15px] font-semibold text-[#1D2224]">
            Remove teacher from your school?
          </p>
          <p className="mt-2 text-[12.5px] leading-[1.55] text-[#68736E]">
            {teacherName ? `${teacherName} will` : "They will"} no longer appear
            in this school&apos;s directory. Their personal account will remain
            available.
          </p>
        </div>

        {/* Footer actions */}
        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-[42px] min-w-[128px] cursor-pointer items-center justify-center rounded-[8px] border border-[#DCE3DF] bg-white px-5 text-[13px] font-semibold text-[#007942] transition-colors hover:bg-[#F3F8F5]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#C14541] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#AB3B37] active:bg-[#96322E]"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Remove Teacher</span>
          </button>
        </div>
      </div>
    </div>
  );
}

