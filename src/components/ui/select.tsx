"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  triggerClassName?: string;
  placeholderItalic?: boolean;
}

export function Select({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Select...",
  className = "",
  triggerClassName = "",
  placeholderItalic = false,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-[35px] w-full cursor-pointer items-center justify-between gap-2 rounded-[7px] border px-3 text-left text-[12px] transition-colors focus:border-[#007942]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007942]/15 ${
          open
            ? "border-[#007942]/70 bg-white ring-2 ring-[#007942]/15"
            : selectedOption
            ? "border-black/[0.32] bg-white"
            : "border-[#DFE4E2] bg-[#F1F3F2]"
        } ${triggerClassName}`}
      >
        <span
          className={`truncate ${
            selectedOption
              ? "text-[#0D1111]"
              : `text-[#9DA5A9] ${placeholderItalic ? "italic" : ""}`
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#5B6460] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute top-[calc(100%+5px)] left-0 z-50 max-h-[210px] w-full min-w-[160px] overflow-y-auto rounded-[9px] border border-[#DDE4E2] bg-white p-1 shadow-[0_10px_28px_rgba(15,23,42,0.1)]"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onValueChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                  isSelected
                    ? "bg-[#EFF9F3] font-semibold text-[#065F3B]"
                    : "text-[#1D2224] hover:bg-[#F5F8F6]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[#007942]"
                    strokeWidth={2.5}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

