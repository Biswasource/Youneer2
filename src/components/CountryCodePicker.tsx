"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

export interface CountryOption {
  iso: string;
  code: string;
  name: string;
}

export const COUNTRIES: CountryOption[] = [
  { iso: "IN", code: "+91", name: "India" },
  { iso: "US", code: "+1", name: "United States" },
  { iso: "GB", code: "+44", name: "United Kingdom" },
  { iso: "AE", code: "+971", name: "United Arab Emirates" },
  { iso: "SA", code: "+966", name: "Saudi Arabia" },
  { iso: "QA", code: "+974", name: "Qatar" },
  { iso: "KW", code: "+965", name: "Kuwait" },
  { iso: "OM", code: "+968", name: "Oman" },
  { iso: "BH", code: "+973", name: "Bahrain" },
  { iso: "CA", code: "+1", name: "Canada" },
  { iso: "AU", code: "+61", name: "Australia" },
  { iso: "SG", code: "+65", name: "Singapore" },
  { iso: "DE", code: "+49", name: "Germany" },
  { iso: "FR", code: "+33", name: "France" },
  { iso: "JP", code: "+81", name: "Japan" },
  { iso: "PK", code: "+92", name: "Pakistan" },
  { iso: "BD", code: "+880", name: "Bangladesh" },
  { iso: "LK", code: "+94", name: "Sri Lanka" },
  { iso: "NP", code: "+977", name: "Nepal" },
  { iso: "ZA", code: "+27", name: "South Africa" },
];

/** Crisp vector flags that render identically on Windows, macOS, and mobile. */
export function CountryFlag({ iso }: { iso: string }) {
  const baseClass =
    "h-[14px] w-[20px] shrink-0 overflow-hidden rounded-[2px] border border-black/[0.1]";

  switch (iso) {
    case "IN":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="12" cy="8" r="0.5" fill="#000080" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((y) => (
            <rect key={y} y={y * 1.23} width="24" height="1.23" fill="#B22234" />
          ))}
          <rect width="10.5" height="8.6" fill="#3C3B6E" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect x="6" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
          <rect width="6" height="16" fill="#FF0000" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <rect x="6" y="6.2" width="12" height="1.2" rx="0.5" fill="#FFFFFF" />
          <rect x="7" y="9.8" width="10" height="1" rx="0.5" fill="#FFFFFF" />
        </svg>
      );
    case "QA":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#8D1B3D" />
          <path d="M0 0H7L9 1.6L7 3.2L9 4.8L7 6.4L9 8L7 9.6L9 11.2L7 12.8L9 14.4L7 16H0Z" fill="#FFFFFF" />
        </svg>
      );
    case "KW":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5.33" fill="#007A3D" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#CE1126" />
          <path d="M0 0L6 5.33V10.67L0 16Z" fill="#000000" />
        </svg>
      );
    case "OM":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect x="6" width="18" height="5.33" fill="#FFFFFF" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#DB161B" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#008000" />
          <rect width="6" height="16" fill="#DB161B" />
        </svg>
      );
    case "BH":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#CE1126" />
          <path d="M0 0H6.5L9 1.6L6.5 3.2L9 4.8L6.5 6.4L9 8L6.5 9.6L9 11.2L6.5 12.8L9 14.4L6.5 16H0Z" fill="#FFFFFF" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="6" height="16" fill="#D52B1E" />
          <rect x="6" width="12" height="16" fill="#FFFFFF" />
          <rect x="18" width="6" height="16" fill="#D52B1E" />
          <path d="M12 4L13.2 7H15L13.6 8.6L14.2 11L12 9.7L9.8 11L10.4 8.6L9 7H10.8Z" fill="#D52B1E" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <rect width="11" height="8" fill="#012169" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M5.5 0V8M0 4H11" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M5.5 0V8M0 4H11" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="17.5" cy="11" r="1.2" fill="#FFFFFF" />
          <circle cx="19" cy="5.5" r="0.9" fill="#FFFFFF" />
          <circle cx="15.5" cy="7" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6.2" cy="4" r="2.2" fill="#FFFFFF" />
          <circle cx="7.1" cy="4" r="1.9" fill="#EF3340" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
        </svg>
      );
    case "PK":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="6" height="16" fill="#FFFFFF" />
          <rect x="6" width="18" height="16" fill="#01411C" />
          <circle cx="15" cy="8" r="3.4" fill="#FFFFFF" />
          <circle cx="16.2" cy="7.5" r="2.9" fill="#01411C" />
        </svg>
      );
    case "BD":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#006A4E" />
          <circle cx="10.5" cy="8" r="4" fill="#F42A41" />
        </svg>
      );
    case "LK":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFBE29" />
          <rect x="1.5" y="1.5" width="3.5" height="13" fill="#00534E" />
          <rect x="5" y="1.5" width="3.5" height="13" fill="#EB7400" />
          <rect x="9.5" y="1.5" width="13" height="13" fill="#8D153A" />
        </svg>
      );
    case "NP":
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <path d="M2 1H14L7 7.5H15L2 15Z" fill="#DC143C" stroke="#003893" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#007A4D" />
          <rect width="24" height="5" fill="#E03C31" />
          <rect y="11" width="24" height="5" fill="#001489" />
          <path d="M0 0L9 8L0 16Z" fill="#000000" />
        </svg>
      );
  }
}

interface CountryCodePickerProps {
  value: string;
  onChange: (code: string) => void;
}

export function CountryCodePicker({ value, onChange }: CountryCodePickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selected =
    COUNTRIES.find((c) => c.code === value) ?? COUNTRIES[0];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.includes(q) ||
        c.iso.toLowerCase().includes(q)
    );
  }, [search]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative h-full shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select country code"
        className="flex h-full cursor-pointer items-center gap-1.5 border-r border-black/[0.12] px-2.5 text-[12px] font-medium text-[#2F3537] transition-colors hover:bg-black/[0.03] focus:outline-none"
      >
        <CountryFlag iso={selected.iso} />
        <span className="tabular-nums">{selected.code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#5B6460] transition-transform ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute top-[calc(100%+6px)] left-0 z-50 w-[256px] overflow-hidden rounded-[10px] border border-[#DDE4E2] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12)]"
        >
          {/* Search input */}
          <div className="border-b border-[#ECEFED] p-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#86908B]"
                strokeWidth={2}
              />
              <input
                type="text"
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or code..."
                className="block h-[32px] w-full rounded-[6px] border border-[#E2E7EA] bg-[#F6F8F7] pr-2.5 pl-8 text-[12px] text-[#0D1111] placeholder:text-[#8E9699] focus:border-[#007942]/60 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Country list */}
          <div className="max-h-[210px] overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-4 text-center text-[11.5px] text-[#727C77]">
                No country found
              </p>
            ) : (
              filtered.map((country) => {
                const isSelected = country.iso === selected.iso;
                return (
                  <button
                    key={country.iso}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(country.code);
                      setOpen(false);
                      setSearch("");
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-[12px] transition-colors ${
                      isSelected
                        ? "bg-[#EFF9F3] font-semibold text-[#065F3B]"
                        : "text-[#1D2224] hover:bg-[#F5F8F6]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <CountryFlag iso={country.iso} />
                      <span className="truncate">{country.name}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span className="text-[11.5px] text-[#66706C] tabular-nums">
                        {country.code}
                      </span>
                      {isSelected && (
                        <Check
                          className="h-3.5 w-3.5 text-[#007942]"
                          strokeWidth={2.5}
                        />
                      )}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

