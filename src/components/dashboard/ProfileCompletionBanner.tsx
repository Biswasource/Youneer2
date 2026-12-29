"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface ProfileCompletionBannerProps {
  completedSteps: number;
  totalSteps: number;
  onCompleteProfile: () => void;
}

export function ProfileCompletionBanner({
  completedSteps,
  totalSteps,
  onCompleteProfile,
}: ProfileCompletionBannerProps) {
  const percent = Math.round((completedSteps / totalSteps) * 100);

  return (
    <section className="flex shrink-0 flex-col gap-3 rounded-[12px] border border-[#E5EBE7] bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <h2 className="text-[14px] font-semibold text-[#111715]">
          Complete your school profile
        </h2>
        <p className="mt-0.5 text-[11px] text-[#68736E]">
          Add your school details to help your community find you.
        </p>

        <div className="mt-2.5 flex items-center gap-3">
          <div className="h-[4px] w-full max-w-[440px] overflow-hidden rounded-full bg-[#E3EAE6]">
            <div
              className="h-full rounded-full bg-[#007942]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="shrink-0 whitespace-nowrap text-[10.5px] text-[#68736E]">
            {completedSteps} of {totalSteps} steps complete
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onCompleteProfile}
        className="inline-flex h-[38px] min-w-[190px] shrink-0 cursor-pointer items-center justify-start gap-2 rounded-[8px] bg-[#007942] px-5 text-[12px] font-semibold text-white shadow-[0_1px_2px_rgba(0,121,66,0.18)] transition-colors hover:bg-[#006637] active:bg-[#00542d]"
      >
        <span>Complete profile</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
      </button>
    </section>
  );
}

