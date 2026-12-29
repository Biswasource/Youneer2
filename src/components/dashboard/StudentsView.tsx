"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import {
  AddStudentModal,
  type NewStudentInput,
} from "@/components/dashboard/AddStudentModal";
import { RemoveStudentModal } from "@/components/dashboard/RemoveStudentModal";

export interface StudentRecord {
  id: string;
  initials: string;
  name: string;
  email: string;
  grade: string;
  status: "Active";
}

const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: "1",
    initials: "AS",
    name: "Aarav Sharma",
    email: "aarav.sharma@school.edu",
    grade: "Grade 10",
    status: "Active",
  },
  {
    id: "2",
    initials: "AR",
    name: "Ananya Rao",
    email: "ananya.rao@school.edu",
    grade: "Grade 9",
    status: "Active",
  },
  {
    id: "3",
    initials: "RM",
    name: "Riya Mehta",
    email: "riya.mehta@school.edu",
    grade: "Grade 11",
    status: "Active",
  },
  {
    id: "4",
    initials: "KP",
    name: "Kabir Patel",
    email: "kabir.patel@school.edu",
    grade: "Grade 10",
    status: "Active",
  },
  {
    id: "5",
    initials: "SK",
    name: "Sara Khan",
    email: "sara.khan@school.edu",
    grade: "Grade 8",
    status: "Active",
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const BASE_TOTAL_STUDENTS = 1248;

interface StudentsViewProps {
  addModalOpen?: boolean;
  onOpenAddModal?: () => void;
  onCloseAddModal?: () => void;
}

export function StudentsView({
  addModalOpen: controlledOpen,
  onOpenAddModal,
  onCloseAddModal,
}: StudentsViewProps) {
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [totalDelta, setTotalDelta] = useState(0);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [internalAddOpen, setInternalAddOpen] = useState(false);
  const [studentToRemove, setStudentToRemove] = useState<StudentRecord | null>(
    null
  );

  const isAddOpen = controlledOpen ?? internalAddOpen;
  const openAdd = onOpenAddModal ?? (() => setInternalAddOpen(true));
  const closeAdd = onCloseAddModal ?? (() => setInternalAddOpen(false));

  const filteredStudents = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return students;
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(trimmed) ||
        student.email.toLowerCase().includes(trimmed)
    );
  }, [students, query]);

  const handleAddStudent = (input: NewStudentInput) => {
    const newStudent: StudentRecord = {
      id: `${Date.now()}`,
      initials: getInitials(input.name),
      name: input.name,
      email: input.email,
      grade: input.grade,
      status: "Active",
    };
    setStudents((prev) => [newStudent, ...prev]);
    setTotalDelta((d) => d + 1);
    toast.success(`Invitation sent to ${input.name}`, {
      description: `An email invite was sent to ${input.email}.`,
    });
  };

  const handleConfirmRemove = () => {
    if (!studentToRemove) return;
    const removedName = studentToRemove.name;
    setStudents((prev) => prev.filter((s) => s.id !== studentToRemove.id));
    setTotalDelta((d) => d - 1);
    setStudentToRemove(null);
    toast.success(`${removedName} removed`, {
      description: "They are no longer in this school's directory.",
    });
  };

  const totalCount = BASE_TOTAL_STUDENTS + totalDelta;

  return (
    <div className="flex w-full flex-col gap-4">
      {/* Header row */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D1111]">
            Students
          </h1>
          <p className="mt-0.5 text-[12px] text-[#66706C]">
            Manage your school&apos;s learners and their progress.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-[38px] min-w-[162px] cursor-pointer items-center justify-start rounded-[8px] bg-[#007942] px-5 text-[12px] font-semibold text-white shadow-[0_1px_2px_rgba(0,121,66,0.18)] transition-colors hover:bg-[#006637] active:bg-[#00542d]"
        >
          + Add Student
        </button>
      </div>

      {/* Students table card — natural height fitting cleanly in 100vh */}
      <section className="overflow-hidden rounded-[12px] border border-[#E5EBE7] bg-white">
        {/* Card header & search */}
        <div className="px-6 pt-4 pb-3">
          <h2 className="text-[14.5px] font-semibold text-[#111715]">
            All students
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
              aria-label="Search students by name or email"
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
                <th className="w-[14%] px-4 py-2 font-semibold">Grade</th>
                <th className="w-[16%] px-4 py-2 font-semibold">Status</th>
                <th className="w-[12%] py-2 pr-6 pl-4 font-semibold" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F3F1]">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-[12px] text-[#68736E]"
                  >
                    No students match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition-colors hover:bg-[#FAFDFB]"
                  >
                    <td className="py-3 pr-4 pl-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EBF3EE] text-[10.5px] font-semibold text-[#007942]">
                          {student.initials}
                        </span>
                        <div className="min-w-0 leading-tight">
                          <p className="truncate text-[12.5px] font-semibold text-[#111715]">
                            {student.name}
                          </p>
                          <p className="mt-0.5 text-[10.5px] text-[#727C77]">
                            Student
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="truncate px-4 py-3 text-[12px] text-[#68736E]">
                      {student.email}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#353D39]">
                      {student.grade}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#007942]">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#007942]" />
                        <span>{student.status}</span>
                      </span>
                    </td>
                    <td className="py-3 pr-6 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => setStudentToRemove(student)}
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
            Showing {filteredStudents.length} of {totalCount.toLocaleString()}{" "}
            students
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

      {/* Add Student drawer modal */}
      <AddStudentModal
        open={isAddOpen}
        onClose={closeAdd}
        onAddStudent={handleAddStudent}
      />

      {/* Remove Student confirmation modal */}
      <RemoveStudentModal
        open={studentToRemove !== null}
        studentName={studentToRemove?.name}
        onClose={() => setStudentToRemove(null)}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}
