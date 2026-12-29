"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart2,
  FileCheck2,
  Home,
  Layers,
  LifeBuoy,
  PieChart,
  Settings,
  Users,
} from "lucide-react";
import { toast } from "sonner";

const TOTAL_AVATARS = 16;

function SidebarAvatar({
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

const TOP_NAV = [
  { id: "home", label: "Home", icon: Home, href: "/student-dashboard" },
  {
    id: "assessment",
    label: "AI Assessment",
    icon: BarChart2,
    href: "/student-dashboard",
  },
  { id: "roadmaps", label: "Roadmaps", icon: Layers, href: null },
  { id: "tasks", label: "Tasks", icon: FileCheck2, href: null },
  { id: "progress", label: "Progress", icon: PieChart, href: null },
  { id: "community", label: "Community", icon: Users, href: null },
] as const;

export type StudentNavId = (typeof TOP_NAV)[number]["id"];

interface StudentSidebarProps {
  activeNav?: StudentNavId;
  onSelectNav?: (id: StudentNavId) => void;
  avatarIndex?: number;
}

export function StudentSidebar({
  activeNav = "assessment",
  onSelectNav,
  avatarIndex = 14,
}: StudentSidebarProps) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [studentName, setStudentName] = useState("Student");

  useEffect(() => {
    try {
      const account = localStorage.getItem("youneer_student_account");
      if (account) {
        const parsed = JSON.parse(account) as { fullName?: string };
        if (parsed.fullName?.trim()) {
          setStudentName(parsed.fullName.trim());
          return;
        }
      }
      const signup = localStorage.getItem("youneer_student_signup");
      if (signup) {
        const parsed = JSON.parse(signup) as { fullName?: string };
        if (parsed.fullName?.trim()) {
          setStudentName(parsed.fullName.trim());
        }
      }
    } catch {
      // Keep default student name
    }
  }, []);

  const handleNavClick = (item: (typeof TOP_NAV)[number]) => {
    onSelectNav?.(item.id);
    if (item.href) {
      router.push(item.href);
    } else {
      toast.info(`${item.label}`, {
        description: "This section is coming soon.",
      });
    }
  };

  return (
    /* Fixed 56px spacer reserves layout space so content never shifts on hover */
    <div className="relative z-40 w-[56px] shrink-0">
      <aside
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className={`absolute inset-y-0 left-0 flex flex-col justify-between overflow-hidden border-r border-[#E9EEEC] bg-white py-3.5 transition-all duration-200 ease-out ${
          expanded
            ? "w-[220px] shadow-[10px_0_32px_rgba(15,23,42,0.09)]"
            : "w-[56px]"
        }`}
      >
        {/* Top nav links */}
        <nav
          aria-label="Student navigation"
          className="flex flex-col gap-1.5 px-2"
        >
          {TOP_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                title={!expanded ? item.label : undefined}
                aria-label={item.label}
                className={`flex h-9 w-full cursor-pointer items-center gap-3 rounded-[9px] px-2.5 text-left transition-colors ${
                  isActive
                    ? "border border-[#D8E2DD] bg-[#F2F7F4] font-semibold text-[#065F3B]"
                    : "border border-transparent font-medium text-[#5B6460] hover:bg-[#F4F7F5] hover:text-[#111715]"
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive ? "text-[#065F3B]" : "text-[#6B7570]"
                  }`}
                  strokeWidth={1.85}
                />
                <span
                  className={`overflow-hidden text-[12.5px] whitespace-nowrap transition-opacity duration-150 ${
                    expanded ? "opacity-100" : "w-0 opacity-0"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom utility links + profile */}
        <div className="flex flex-col gap-1.5 px-2">
          <button
            type="button"
            onClick={() =>
              toast.info("Help & Support", {
                description: "Reach out anytime at support@youneer.edu.",
              })
            }
            title={!expanded ? "Help & Support" : undefined}
            aria-label="Help & Support"
            className="flex h-9 w-full cursor-pointer items-center gap-3 rounded-[9px] px-2.5 text-left font-medium text-[#5B6460] transition-colors hover:bg-[#F4F7F5] hover:text-[#111715]"
          >
            <LifeBuoy
              className="h-[18px] w-[18px] shrink-0 text-[#6B7570]"
              strokeWidth={1.85}
            />
            <span
              className={`overflow-hidden text-[12.5px] whitespace-nowrap transition-opacity duration-150 ${
                expanded ? "opacity-100" : "w-0 opacity-0"
              }`}
            >
              Help &amp; Support
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              toast.info("Settings", {
                description: "Workspace preferences coming soon.",
              })
            }
            title={!expanded ? "Settings" : undefined}
            aria-label="Settings"
            className="flex h-9 w-full cursor-pointer items-center gap-3 rounded-[9px] px-2.5 text-left font-medium text-[#5B6460] transition-colors hover:bg-[#F4F7F5] hover:text-[#111715]"
          >
            <Settings
              className="h-[18px] w-[18px] shrink-0 text-[#6B7570]"
              strokeWidth={1.85}
            />
            <span
              className={`overflow-hidden text-[12.5px] whitespace-nowrap transition-opacity duration-150 ${
                expanded ? "opacity-100" : "w-0 opacity-0"
              }`}
            >
              Settings
            </span>
          </button>

          <div className="my-1 border-t border-[#F0F3F1]" />

          <button
            type="button"
            onClick={() => router.push("/student-setup")}
            title={!expanded ? studentName : undefined}
            aria-label="View student profile"
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-[9px] p-1 text-left transition-colors hover:bg-[#F4F7F5]"
          >
            <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#DDE2DF] bg-[#F4F7F5]">
              <SidebarAvatar index={avatarIndex} className="h-8 w-8" />
            </span>
            <span
              className={`min-w-0 overflow-hidden leading-tight whitespace-nowrap transition-opacity duration-150 ${
                expanded ? "opacity-100" : "w-0 opacity-0"
              }`}
            >
              <span className="block truncate text-[12px] font-semibold text-[#111715]">
                {studentName}
              </span>
              <span className="block text-[10px] text-[#727C77]">
                View profile
              </span>
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}

