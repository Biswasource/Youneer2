"use client";

import React from "react";
import { ChevronDown, Menu } from "lucide-react";

interface TopBarProps {
  schoolName: string;
  onOpenMobileMenu: () => void;
}

export function TopBar({ schoolName, onOpenMobileMenu }: TopBarProps) {
  return (
    <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#E7ECE9] bg-white px-5 lg:px-7">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="cursor-pointer rounded-md p-1.5 text-[#303638] hover:bg-[#F2F5F3] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="text-[13px] font-semibold text-[#111715]">
          {schoolName}
        </span>
      </div>

      <button
        type="button"
        className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-[#5B6460] transition-colors hover:text-[#111715]"
      >
        <span>School admin</span>
        <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
    </header>
  );
}

