"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  iconBgClassName: string;
  title: string;
  subtitle: string;
  primaryValue: string;
  primaryLabel: string;
  secondaryValue: string;
  secondaryLabel: string;
  progressPercent: number;
  progressLabel: string;
  onViewAll: () => void;
}

export function StatCard({
  icon,
  iconBgClassName,
  title,
  subtitle,
  primaryValue,
  primaryLabel,
  secondaryValue,
  secondaryLabel,
  progressPercent,
  progressLabel,
  onViewAll,
}: StatCardProps) {
  return (
    <section className="rounded-[12px] border border-[#E0EFE6] bg-[#EFF9F3] p-4 lg:px-5 lg:py-4">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] ${iconBgClassName}`}
          >
            {icon}
          </span>
          <div>
            <h2 className="text-[14px] font-semibold leading-tight text-[#111715]">
              {title}
            </h2>
            <p className="mt-0.5 text-[11px] text-[#68736E]">{subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex min-w-[96px] cursor-pointer items-center justify-start gap-1.5 rounded-[7px] border border-[#DCECE2] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#007942] transition-colors hover:bg-[#F7FCF9]"
        >
          <span>View all</span>
          <ArrowRight className="h-3 w-3" strokeWidth={2.2} />
        </button>
      </div>

      {/* Metrics row */}
      <div className="mt-5 grid grid-cols-[0.82fr_1.18fr]">
        <div className="border-r border-[#D6E7DC] pr-4">
          <p className="text-[28px] font-bold leading-none tracking-[-0.025em] text-[#0D1111]">
            {primaryValue}
          </p>
          <p className="mt-1.5 text-[11px] text-[#66706C]">{primaryLabel}</p>
        </div>
        <div className="pl-5">
          <p className="text-[28px] font-bold leading-none tracking-[-0.025em] text-[#0D1111]">
            {secondaryValue}
          </p>
          <p className="mt-1.5 text-[11px] text-[#66706C]">{secondaryLabel}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="h-[4px] w-full overflow-hidden rounded-full bg-[#D7E8DE]">
          <div
            className="h-full rounded-full bg-[#007942]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-[#66706C]">
          <span className="font-semibold text-[#007942]">
            {progressPercent}%
          </span>{" "}
          <span className="ml-1">{progressLabel}</span>
        </p>
      </div>
    </section>
  );
}

