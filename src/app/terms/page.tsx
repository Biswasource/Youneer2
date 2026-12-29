import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { YouneerLogo } from "@/components/YouneerLogo";

export default function TermsPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-white px-5 py-10">
      <SkyBackdrop />

      <div className="relative z-10 flex w-full max-w-[720px] flex-col">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/student-signup"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#2F3537] transition-colors hover:text-[#007942]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            <span>Back</span>
          </Link>
          <YouneerLogo className="h-[28px] w-auto" />
          <span className="w-[54px]" aria-hidden="true" />
        </div>

        <article className="rounded-[14px] border border-[#E5EBE7] bg-white/95 px-7 py-7 shadow-[0_4px_20px_rgba(15,23,42,0.04)] backdrop-blur-sm">
          <h1 className="text-[24px] font-bold tracking-[-0.025em] text-[#0D1111]">
            Terms of Service
          </h1>
          <p className="mt-1 text-[12px] text-[#66706C]">
            Last updated: December 2026
          </p>

          <div className="mt-6 space-y-5 text-[13px] leading-[1.65] text-[#353D39]">
            <section>
              <h2 className="text-[14.5px] font-semibold text-[#111715]">
                1. Acceptance of Terms
              </h2>
              <p className="mt-1">
                By creating an account or accessing Youneer, you agree to be
                bound by these Terms of Service and our Privacy Policy. If you
                are registering on behalf of a school or university, you confirm
                that you are authorized to accept these terms for your
                institution.
              </p>
            </section>

            <section>
              <h2 className="text-[14.5px] font-semibold text-[#111715]">
                2. Account Responsibility
              </h2>
              <p className="mt-1">
                You are responsible for maintaining the confidentiality of your
                login credentials and for all activity that occurs under your
                account. Please provide accurate, up-to-date information when
                registering as a student, teacher, or school administrator.
              </p>
            </section>

            <section>
              <h2 className="text-[14.5px] font-semibold text-[#111715]">
                3. Acceptable Use
              </h2>
              <p className="mt-1">
                Youneer is designed for learning, roadmaps, coaching, and school
                collaboration. You agree not to misuse the platform, upload
                harmful or unlawful content, interfere with system security, or
                impersonate another user or institution.
              </p>
            </section>

            <section>
              <h2 className="text-[14.5px] font-semibold text-[#111715]">
                4. Intellectual Property
              </h2>
              <p className="mt-1">
                All branding, design elements, and software provided by Youneer
                remain the property of Youneer. Content you create—such as
                learning roadmaps and course materials—remains yours, with a
                limited license allowing Youneer to host and display it for your
                workspace.
              </p>
            </section>

            <section>
              <h2 className="text-[14.5px] font-semibold text-[#111715]">
                5. Changes &amp; Contact
              </h2>
              <p className="mt-1">
                We may update these terms as Youneer evolves. Continued use of
                the platform after changes take effect constitutes acceptance of
                the updated terms. For questions, contact us at{" "}
                <span className="font-medium text-[#007942]">
                  support@youneer.edu
                </span>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
