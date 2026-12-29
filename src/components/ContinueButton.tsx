"use client";

import React, { useState } from "react";

interface ContinueButtonProps {
  title?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  hasArrow?: boolean;
  showOuterTray?: boolean;
  className?: string;
}

export function ContinueButton({
  title = "Continue",
  type = "button",
  onClick,
  disabled = false,
  hasArrow,
  showOuterTray = true,
  className = "",
}: ContinueButtonProps) {
  const [pressed, setPressed] = useState(false);
  const showArrow = hasArrow ?? title.toLowerCase().includes("continue");

  const handlePressStart = () => {
    if (!disabled) setPressed(true);
  };

  const handlePressEnd = () => {
    setPressed(false);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseDown={handlePressStart}
      onMouseUp={handlePressEnd}
      onMouseLeave={handlePressEnd}
      onTouchStart={handlePressStart}
      onTouchEnd={handlePressEnd}
      onTouchCancel={handlePressEnd}
      className={`w-full select-none text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10b67b]/60 focus-visible:ring-offset-2 ${
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      } ${
        showOuterTray
          ? disabled
            ? "rounded-[12px] border border-[#334155] bg-[#1e293b] px-[2px] pt-[1.5px] pb-[4px]"
            : "rounded-[12px] border border-[#232a37] bg-[#10131a] px-[2px] pt-[1.5px] pb-[4px]"
          : ""
      } ${className}`}
    >
      {/* Compact bevel layer */}
      <span
        className={`block w-full rounded-[10px] pb-[3.5px] ${
          disabled ? "bg-[#475569]" : "bg-[#07805a]"
        }`}
      >
        {/* Animated sleek face */}
        <span
          className="relative flex min-h-[34px] w-full items-center justify-center gap-1.5 overflow-hidden rounded-[9px] px-4 py-1"
          style={{
            transform: pressed ? "translateY(2.5px)" : "translateY(0px)",
            transition: pressed
              ? "transform 75ms ease-out"
              : "transform 110ms ease-out",
            background: disabled
              ? "linear-gradient(180deg, #9ca3af 0%, #6b7280 100%)"
              : "linear-gradient(180deg, #0a9863 0%, #10b67b 100%)",
          }}
        >
          {/* Top specular rim highlight */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] ${
              disabled ? "bg-white/15" : "bg-white/30"
            }`}
          />

          <span className="truncate text-[13.5px] font-semibold leading-none tracking-[0.15px] text-white">
            {title}
          </span>

          {showArrow && (
            <svg
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="#ffffff"
                strokeWidth={2.1}
              />
              <path
                d="M8.5 12h7M12.5 8.5l3.5 3.5-3.5 3.5"
                stroke="#ffffff"
                strokeWidth={2.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}
