"use client";

import React, { useEffect, useState } from "react";
import { GraduationCap, Users } from "lucide-react";
import { Sidebar, type NavId } from "@/components/dashboard/Sidebar";
import { TopBar } from "@/components/dashboard/TopBar";
import { StatCard } from "@/components/dashboard/StatCard";
import { ProfileCompletionBanner } from "@/components/dashboard/ProfileCompletionBanner";
import {
  RecentActivityTable,
  type ActivityItem,
} from "@/components/dashboard/RecentActivityTable";
import { StudentsView } from "@/components/dashboard/StudentsView";
import { TeachersView } from "@/components/dashboard/TeachersView";
import { SchoolProfileView } from "@/components/dashboard/SchoolProfileView";

const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    initials: "AS",
    name: "Aarav Sharma",
    role: "Student · Grade 10",
    activity: "Created a learning roadmap",
    type: "Roadmap",
    when: "Today",
  },
  {
    initials: "PN",
    name: "Priya Nair",
    role: "Teacher · Mathematics",
    activity: "Created a coaching course",
    type: "Coaching",
    when: "Yesterday",
  },
  {
    initials: "RM",
    name: "Riya Mehta",
    role: "Student · Grade 11",
    activity: "Updated a learning roadmap",
    type: "Roadmap",
    when: "2 days ago",
  },
  {
    initials: "DT",
    name: "Daniel Thomas",
    role: "Teacher · Science",
    activity: "Created a coaching course",
    type: "Coaching",
    when: "3 days ago",
  },
];

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState<NavId>("overview");
  const [schoolName, setSchoolName] = useState("Greenwood International School");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [addTeacherOpen, setAddTeacherOpen] = useState(false);
  const [profileSteps, setProfileSteps] = useState(2);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("youneer_school_signup");
      if (saved) {
        const parsed = JSON.parse(saved) as { schoolName?: string };
        if (parsed.schoolName && parsed.schoolName.trim()) {
          setSchoolName(parsed.schoolName.trim());
        }
      }
    } catch {
      // Keep default school name
    }
  }, []);

  const shortSchoolName = schoolName.split(" ")[0] || "Greenwood";

  return (
    <div className="flex min-h-screen w-full bg-[#F8FAF9] text-[#0D1111] lg:h-screen lg:overflow-hidden">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        schoolName={schoolName}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col lg:h-full lg:overflow-hidden">
        <TopBar
          schoolName={schoolName}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main
          className={`flex w-full flex-1 flex-col lg:min-h-0 lg:overflow-hidden ${
            activeNav === "students" ||
            activeNav === "teachers" ||
            activeNav === "school-profile"
              ? "px-6 py-5 lg:px-8"
              : "gap-3.5 px-5 py-4 lg:px-7"
          }`}
        >
          {activeNav === "students" ? (
            <StudentsView
              addModalOpen={addStudentOpen}
              onOpenAddModal={() => setAddStudentOpen(true)}
              onCloseAddModal={() => setAddStudentOpen(false)}
            />
          ) : activeNav === "teachers" ? (
            <TeachersView
              addModalOpen={addTeacherOpen}
              onOpenAddModal={() => setAddTeacherOpen(true)}
              onCloseAddModal={() => setAddTeacherOpen(false)}
            />
          ) : activeNav === "school-profile" ? (
            <SchoolProfileView
              schoolName={schoolName}
              onUpdateSchoolName={setSchoolName}
              onStepsChange={setProfileSteps}
            />
          ) : (
            <>
              {/* Welcome header & action buttons */}
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D1111]">
                    Welcome to {shortSchoolName}
                  </h1>
                  <p className="mt-0.5 text-[12px] text-[#66706C]">
                    Here&apos;s what&apos;s happening across your school.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav("students");
                      setAddStudentOpen(true);
                    }}
                    className="inline-flex h-[38px] min-w-[162px] cursor-pointer items-center justify-start rounded-[8px] bg-[#007942] px-5 text-[12px] font-semibold text-white shadow-[0_1px_2px_rgba(0,121,66,0.18)] transition-colors hover:bg-[#006637] active:bg-[#00542d]"
                  >
                    + Add student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav("teachers");
                      setAddTeacherOpen(true);
                    }}
                    className="inline-flex h-[38px] min-w-[178px] cursor-pointer items-center justify-start rounded-[8px] border border-[#DCE3DF] bg-white px-5 text-[12px] font-semibold text-[#007942] transition-colors hover:bg-[#F3F8F5]"
                  >
                    + Add teacher
                  </button>
                </div>
              </div>

              {/* Summary stat cards */}
              <div className="grid shrink-0 grid-cols-1 gap-4 md:grid-cols-2">
                <StatCard
                  icon={<GraduationCap className="h-[17px] w-[17px]" strokeWidth={2} />}
                  iconBgClassName="bg-[#DAF0E3] text-[#007942]"
                  title="Students"
                  subtitle="Your school community"
                  primaryValue="1,248"
                  primaryLabel="Total students"
                  secondaryValue="312"
                  secondaryLabel="Students with roadmaps"
                  progressPercent={25}
                  progressLabel="of students"
                  onViewAll={() => setActiveNav("students")}
                />

                <StatCard
                  icon={<Users className="h-[16px] w-[16px]" strokeWidth={2} />}
                  iconBgClassName="bg-[#E3ECFA] text-[#2D5DA8]"
                  title="Teachers"
                  subtitle="Your school educators"
                  primaryValue="84"
                  primaryLabel="Total teachers"
                  secondaryValue="26"
                  secondaryLabel="Teachers creating coaching or courses"
                  progressPercent={31}
                  progressLabel="of teachers"
                  onViewAll={() => setActiveNav("teachers")}
                />
              </div>

              {/* Complete your school profile banner */}
              <ProfileCompletionBanner
                completedSteps={profileSteps}
                totalSteps={5}
                onCompleteProfile={() => setActiveNav("school-profile")}
              />

              {/* Recent school activity table */}
              <RecentActivityTable items={RECENT_ACTIVITIES} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
