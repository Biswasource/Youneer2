"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  GraduationCap,
  LayoutGrid,
  Settings,
  Users,
  X,
} from "lucide-react";
import { YouneerLogo } from "@/components/YouneerLogo";

export const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "students", label: "Students", icon: GraduationCap },
  { id: "teachers", label: "Teachers", icon: Users },
  { id: "school-profile", label: "School profile", icon: Building2 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export type NavId = (typeof NAV_ITEMS)[number]["id"];

interface SidebarProps {
  activeNav: NavId;
  onSelectNav: (id: NavId) => void;
  schoolName: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeNav,
  onSelectNav,
  schoolName,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[224px] shrink-0 flex-col bg-[#064A30] px-4 py-6 text-white transition-transform duration-200 lg:static lg:h-full lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand wordmark */}
        <div className="mb-7 flex items-center justify-between px-2.5">
          <Link href="/dashboard" aria-label="Youneer dashboard">
            <YouneerLogo color="#FFFFFF" className="h-[24px] w-auto" />
          </Link>
          <button
            type="button"
            className="cursor-pointer rounded-md p-1 text-white/80 hover:bg-white/10 lg:hidden"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="space-y-1.5" aria-label="Sidebar navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectNav(item.id);
                  onCloseMobile();
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-[8px] px-3.5 py-2.5 text-left text-[13px] transition-colors ${
                  isActive
                    ? "bg-gradient-to-r from-[#247052] to-[#1B5E43] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "font-medium text-white/75 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <Icon
                  className={`h-[16px] w-[16px] shrink-0 ${
                    isActive ? "text-white" : "text-white/70"
                  }`}
                  strokeWidth={1.9}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom school info */}
        <div className="mt-auto px-2.5 pt-4">
          <p className="truncate text-[11px] font-semibold text-white">
            {schoolName}
          </p>
          <p className="mt-0.5 text-[10.5px] text-white/65">
            School administrator
          </p>
        </div>
      </aside>
    </>
  );
}
