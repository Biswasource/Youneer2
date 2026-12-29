"use client";

import React from "react";

interface SocialAuthButtonsProps {
  onSelect?: (provider: "google" | "apple" | "linkedin") => void;
}

export function SocialAuthButtons({ onSelect }: SocialAuthButtonsProps) {
  return (
    <div className="grid w-full grid-cols-3 gap-3">
      {/* Google */}
      <button
        type="button"
        onClick={() => onSelect?.("google")}
        aria-label="Continue with Google"
        className="flex h-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all hover:border-black/[0.18] hover:bg-[#FAFAFA] active:scale-[0.98]"
      >
        <svg
          width={20}
          height={20}
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
      </button>

      {/* Apple */}
      <button
        type="button"
        onClick={() => onSelect?.("apple")}
        aria-label="Continue with Apple"
        className="flex h-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all hover:border-black/[0.18] hover:bg-[#FAFAFA] active:scale-[0.98]"
      >
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="#0D1111"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
      </button>

      {/* LinkedIn */}
      <button
        type="button"
        onClick={() => onSelect?.("linkedin")}
        aria-label="Continue with LinkedIn"
        className="flex h-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all hover:border-black/[0.18] hover:bg-[#FAFAFA] active:scale-[0.98]"
      >
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            fill="#0A66C2"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
          />
        </svg>
      </button>
    </div>
  );
}

