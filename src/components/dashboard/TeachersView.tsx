"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import {
  AddTeacherModal,
  type NewTeacherInput,
} from "@/components/dashboard/AddTeacherModal";
import { RemoveTeacherModal } from "@/components/dashboard/RemoveTeacherModal";

export interface TeacherRecord {
  id: string;
  initials: string;
  name: string;
  email: string;
  subject: string;
  status: "Active";
}

const INITIAL_TEACHERS: TeacherRecord[] = [
  {
    id: "1",
    initials: "PN",
    name: "Priya Nair",
    email: "priya.nair@school.edu",
    subject: "Mathematics",
    status: "Active",
  },
  {
    id: "2",
    initials: "DT",
    name: "Daniel Thomas",
    email: "daniel.thomas@school.edu",
    subject: "Science",
    status: "Active",
  },
  {
    id: "3",
    initials: "MK",
    name: "Meera Kulkarni",
    email: "meera.kulkarni@school.edu",
    subject: "English",
    status: "Active",
  },
  {
    id: "4",
    initials: "AV",
    name: "Arjun Verma",
    email: "arjun.verma@school.edu",
    subject: "Computer Science",
    status: "Active",
  },
  {
    id: "5",
    initials: "EM",
    name: "Elena Morris",
    email: "elena.morris@school.edu",
    subject: "History",
    status: "Active",
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const BASE_TOTAL_TEACHERS = 84;

interface TeachersViewProps {
  addModalOpen?: boolean;
  onOpenAddModal?: () => void;
  onCloseAddModal?: () => void;
}

export function TeachersView({
  addModalOpen: controlledOpen,
  onOpenAddModal,
  onCloseAddModal,
}: TeachersViewProps) {
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS);
  const [totalDelta, setTotalDelta] = useState(0);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [internalAddOpen, setInternalAddOpen] = useState(false);
  const [teacherToRemove, setTeacherToRemove] = useState<TeacherRecord | null>(
    null
  );

  const isAddOpen = controlledOpen ?? internalAddOpen;
  const openAdd = onOpenAddModal ?? (() => setInternalAddOpen(true));
  const closeAdd = onCloseAddModal ?? (() => setInternalAddOpen(false));

  const filteredTeachers = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return teachers;
    return teachers.filter(
      (teacher) =>
        teacher.name.toLowerCase().includes(trimmed) ||
        teacher.email.toLowerCase().includes(trimmed)
    );
  }, [teachers, query]);

  const handleAddTeacher = (input: NewTeacherInput) => {
    const newTeacher: TeacherRecord = {
      id: `${Date.now()}`,
      initials: getInitials(input.name),
      name: input.name,
      email: input.email,
      subject: input.subject,
      status: "Active",
    };
    setTeachers((prev) => [newTeacher, ...prev]);
    setTotalDelta((d) => d + 1);
    toast.success(`Invitation sent to ${input.name}`, {
      description: `An email invite was sent to ${input.email}.`,
    });
  };

  const handleConfirmRemove = () => {
    if (!teacherToRemove) return;
    const removedName = teacherToRemove.name;
    setTeachers((prev) => prev.filter((t) => t.id !== teacherToRemove.id));
    setTotalDelta((d) => d - 1);
    setTeacherToRemove(null);
    toast.success(`${removedName} removed`, {
      description: "They are no longer in this school's directory.",
    });
  };

  const totalCount = BASE_TOTAL_TEACHERS + totalDelta;

  return (
    <div className="flex w-full flex-col gap-4">
      {/* Header row */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D1111]">
            Teachers
          </h1>
          <p className="mt-0.5 text-[12px] text-[#66706C]">
            Manage your school&apos;s educators and courses.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-[38px] min-w-[162px] cursor-pointer items-center justify-start rounded-[8px] bg-[#007942] px-5 text-[12px] font-semibold text-white shadow-[0_1px_2px_rgba(0,121,66,0.18)] transition-colors hover:bg-[#006637] active:bg-[#00542d]"
        >
          + Add Teacher
        </button>
      </div>

      {/* Teachers table card — natural height fitting cleanly in 100vh */}
      <section className="overflow-hidden rounded-[12px] border border-[#E5EBE7] bg-white">
        {/* Card header & search */}
        <div className="px-6 pt-4 pb-3">
          <h2 className="text-[14.5px] font-semibold text-[#111715]">
            All teachers
          </h2>

          <div className="relative mt-2.5 max-w-[290px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#86908B]"
              strokeWidth={2}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email"
              aria-label="Search teachers by name or email"
              className="block h-[34px] w-full rounded-[7px] border border-[#E7ECE9] bg-[#F4F7F5] pr-3 pl-9 text-[12px] text-[#111715] placeholder:text-[#86908B] transition-colors focus:border-[#007942]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15"
            />
          </div>
        </div>

        {/* Table */}
        <div className="max-h-[calc(100vh-290px)] overflow-auto">
          <table className="w-full min-w-[680px] table-fixed border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-white">
              <tr className="border-b border-[#ECEFED] text-[10px] font-semibold uppercase tracking-[0.04em] text-[#7A847F]">
                <th className="w-[26%] py-2 pr-4 pl-6 font-semibold">Name</th>
                <th className="w-[32%] px-4 py-2 font-semibold">Email</th>
                <th className="w-[16%] px-4 py-2 font-semibold">Subject</th>
                <th className="w-[14%] px-4 py-2 font-semibold">Status</th>
                <th className="w-[12%] py-2 pr-6 pl-4 font-semibold" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F3F1]">
              {filteredTeachers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-[12px] text-[#68736E]"
                  >
                    No teachers match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredTeachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className="transition-colors hover:bg-[#FAFDFB]"
                  >
                    <td className="py-3 pr-4 pl-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E4EEFC] text-[10.5px] font-semibold text-[#2D5DA8]">
                          {teacher.initials}
                        </span>
                        <div className="min-w-0 leading-tight">
                          <p className="truncate text-[12.5px] font-semibold text-[#111715]">
                            {teacher.name}
                          </p>
                          <p className="mt-0.5 text-[10.5px] text-[#727C77]">
                            Teacher
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="truncate px-4 py-3 text-[12px] text-[#68736E]">
                      {teacher.email}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#353D39]">
                      {teacher.subject}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#007942]">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#007942]" />
                        <span>{teacher.status}</span>
                      </span>
                    </td>
                    <td className="py-3 pr-6 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => setTeacherToRemove(teacher)}
                        className="cursor-pointer text-[11.5px] font-medium text-[#6B7570] transition-colors hover:text-red-600 focus:outline-none"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer pagination */}
        <div className="flex items-center justify-between border-t border-[#F0F3F1] px-6 py-3 text-[11px] text-[#68736E]">
          <span>
            Showing {filteredTeachers.length} of {totalCount.toLocaleString()}{" "}
            teachers
          </span>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="cursor-pointer transition-colors hover:text-[#111715]"
            >
              Previous
            </button>
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`cursor-pointer px-1 transition-colors ${
                  page === num
                    ? "font-semibold text-[#111715]"
                    : "hover:text-[#111715]"
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(3, p + 1))}
              className="cursor-pointer transition-colors hover:text-[#111715]"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Add Teacher modal */}
      <AddTeacherModal
        open={isAddOpen}
        onClose={closeAdd}
        onAddTeacher={handleAddTeacher}
      />

      {/* Remove Teacher confirmation modal */}
      <RemoveTeacherModal
        open={teacherToRemove !== null}
        teacherName={teacherToRemove?.name}
        onClose={() => setTeacherToRemove(null)}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}

