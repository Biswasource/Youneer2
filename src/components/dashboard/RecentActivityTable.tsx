"use client";

import React from "react";

export interface ActivityItem {
  initials: string;
  name: string;
  role: string;
  activity: string;
  type: "Roadmap" | "Coaching";
  when: string;
}

interface RecentActivityTableProps {
  items: ActivityItem[];
}

export function RecentActivityTable({ items }: RecentActivityTableProps) {
  return (
    <section className="flex flex-1 flex-col overflow-hidden rounded-[12px] border border-[#E5EBE7] bg-white lg:min-h-0">
      {/* Header row */}
      <div className="flex shrink-0 items-start justify-between gap-3 px-5 pt-4 pb-3">
        <div>
          <h2 className="text-[14px] font-semibold text-[#111715]">
            Recent school activity
          </h2>
          <p className="mt-0.5 text-[11px] text-[#68736E]">
            A glimpse of what students and teachers are doing
          </p>
        </div>

        <span className="inline-flex min-w-[126px] shrink-0 items-center justify-start rounded-[7px] bg-[#F2F5F3] px-3.5 py-1.5 text-[10.5px] font-medium text-[#5B6460]">
          Recent activity
        </span>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto lg:min-h-0">
        <table className="w-full min-w-[600px] table-fixed border-collapse text-left">
          <thead className="sticky top-0 z-10">
            <tr className="border-y border-[#ECEFED] bg-[#F6F8F7] text-[10px] font-semibold uppercase tracking-[0.04em] text-[#7A847F]">
              <th className="w-[30%] py-2 pr-4 pl-5 font-semibold">Person</th>
              <th className="w-[34%] px-4 py-2 font-semibold">Activity</th>
              <th className="w-[18%] px-4 py-2 font-semibold">Type</th>
              <th className="w-[18%] py-2 pr-5 pl-4 font-semibold">When</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F3F1]">
            {items.map((item) => {
              const isRoadmap = item.type === "Roadmap";
              return (
                <tr
                  key={`${item.name}-${item.when}`}
                  className="transition-colors hover:bg-[#FAFDFB]"
                >
                  <td className="py-2.5 pr-4 pl-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                          isRoadmap
                            ? "bg-[#E2F4EA] text-[#007942]"
                            : "bg-[#E4EEFC] text-[#2D5DA8]"
                        }`}
                      >
                        {item.initials}
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-[12px] font-semibold text-[#111715]">
                          {item.name}
                        </p>
                        <p className="truncate text-[10px] text-[#727C77]">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="truncate px-4 py-2.5 text-[11.5px] text-[#353D39]">
                    {item.activity}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-flex min-w-[84px] items-center justify-start rounded-full px-3 py-1 text-[10px] font-semibold ${
                        isRoadmap
                          ? "bg-[#E2F4EA] text-[#007942]"
                          : "bg-[#E4EEFC] text-[#2D5DA8]"
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="py-2.5 pr-5 pl-4 text-[11px] text-[#68736E]">
                    {item.when}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

