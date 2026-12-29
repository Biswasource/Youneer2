import React from "react";
import Image from "next/image";

export function SkyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Background photograph */}
      <Image
        src="/sky-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_24%] opacity-[0.62]"
      />

      {/* Soft atmospheric white haze matching the reference login design */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.18) 28%, rgba(255,255,255,0.46) 46%, rgba(255,255,255,0.82) 60%, rgba(255,255,255,0.97) 71%, #ffffff 78%)",
        }}
      />

      {/* Subtle radial softening behind the form so text and inputs remain crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 42% at 50% 34%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.14) 60%, transparent 100%)",
        }}
      />
    </div>
  );
}
