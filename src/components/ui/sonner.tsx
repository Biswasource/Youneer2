"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-[#0D1111] group-[.toaster]:border group-[.toaster]:border-[#E5EBE7] group-[.toaster]:shadow-[0_8px_24px_rgba(15,23,42,0.08)] group-[.toaster]:rounded-[10px] group-[.toaster]:font-sans",
          title: "group-[.toast]:text-[12.5px] group-[.toast]:font-semibold",
          description: "group-[.toast]:text-[11.5px] group-[.toast]:text-[#66706C]",
          actionButton:
            "group-[.toast]:bg-[#007942] group-[.toast]:text-white group-[.toast]:rounded-[6px]",
          cancelButton:
            "group-[.toast]:bg-[#F2F5F3] group-[.toast]:text-[#303638] group-[.toast]:rounded-[6px]",
          success:
            "group-[.toaster]:border-[#007942]/25 group-[.toaster]:text-[#065F3B]",
          error:
            "group-[.toaster]:border-red-200 group-[.toaster]:text-red-700",
        },
      }}
      {...props}
    />
  );
}

