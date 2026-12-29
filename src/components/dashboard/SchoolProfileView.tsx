"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";

const COUNTRY_OPTIONS = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Saudi Arabia",
  "Canada",
  "Australia",
  "Singapore",
  "Other",
];

const INSTITUTION_TYPES = [
  "University",
  "College",
  "International School",
  "High School",
  "Secondary School",
  "Training Institute",
];

interface SchoolProfileData {
  schoolName: string;
  institutionType: string;
  contactEmail: string;
  phone: string;
  website: string;
  address: string;
  city: string;
  country: string;
  about: string;
}

type FieldErrors = Partial<Record<keyof SchoolProfileData, string>>;

interface SchoolProfileViewProps {
  schoolName: string;
  onUpdateSchoolName: (name: string) => void;
  onStepsChange?: (completed: number) => void;
}

export function SchoolProfileView({
  schoolName,
  onUpdateSchoolName,
  onStepsChange,
}: SchoolProfileViewProps) {
  const [form, setForm] = useState<SchoolProfileData>({
    schoolName,
    institutionType: "",
    contactEmail: "",
    phone: "",
    website: "",
    address: "",
    city: "",
    country: "",
    about: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem("youneer_school_profile");
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<SchoolProfileData>;
        setForm((prev) => ({
          ...prev,
          ...parsed,
          schoolName: parsed.schoolName?.trim() || schoolName,
        }));
        return;
      }
      const signup = localStorage.getItem("youneer_school_signup");
      if (signup) {
        const parsedSignup = JSON.parse(signup) as {
          schoolName?: string;
          email?: string;
        };
        setForm((prev) => ({
          ...prev,
          schoolName: parsedSignup.schoolName?.trim() || schoolName,
          contactEmail: parsedSignup.email?.trim() || "",
        }));
        return;
      }
    } catch {
      // Ignore storage errors
    }
    setForm((prev) => ({ ...prev, schoolName }));
  }, [schoolName]);

  // 5 live profile completion steps
  const step1Done = Boolean(form.schoolName.trim() && form.institutionType);
  const step2Done = Boolean(form.contactEmail.trim() && form.phone.trim());
  const step3Done = Boolean(
    form.address.trim() && form.city.trim() && form.country.trim()
  );
  const step4Done = Boolean(form.website.trim());
  const step5Done = Boolean(form.about.trim());

  const completedSteps = [
    step1Done,
    step2Done,
    step3Done,
    step4Done,
    step5Done,
  ].filter(Boolean).length;

  useEffect(() => {
    onStepsChange?.(completedSteps);
  }, [completedSteps, onStepsChange]);

  const handleChange = (field: keyof SchoolProfileData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!form.schoolName.trim()) {
      nextErrors.schoolName = "School or university name is required.";
    }
    if (!form.institutionType) {
      nextErrors.institutionType = "Select an institution type.";
    }
    if (!form.contactEmail.trim()) {
      nextErrors.contactEmail = "Official email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim())) {
      nextErrors.contactEmail = "Enter a valid email address.";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Campus phone number is required.";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Campus address is required.";
    }
    if (!form.city.trim()) {
      nextErrors.city = "City is required.";
    }
    if (!form.country.trim()) {
      nextErrors.country = "Select a country.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      localStorage.setItem("youneer_school_profile", JSON.stringify(form));
      localStorage.setItem(
        "youneer_school_signup",
        JSON.stringify({
          schoolName: form.schoolName.trim(),
          email: form.contactEmail.trim(),
        })
      );
    } catch {
      // Ignore storage errors
    }

    onUpdateSchoolName(form.schoolName.trim());
    toast.success("School profile saved", {
      description: "Your institution details have been updated.",
    });
  };

  const inputBase = (hasError?: string) =>
    `block h-[38px] w-full rounded-[7px] border bg-white px-3.5 text-[12.5px] text-[#0D1111] placeholder:text-[#9DA5A9] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-[#E2E7EA] focus:border-[#007942]/70 focus:ring-[#007942]/15"
    }`;

  return (
    <div className="flex w-full flex-col gap-3.5">
      {/* Header */}
      <div>
        <h1 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D1111]">
          Complete your school profile
        </h1>
        <p className="mt-0.5 text-[12px] text-[#66706C]">
          Tell your community more about your school or university. Fields
          marked <span className="font-semibold text-red-500">*</span> are
          required.
        </p>
      </div>

      {/* School details card — compact layout fitting cleanly inside 100vh */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[12px] border border-[#E5EBE7] bg-white px-6 py-4"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[14.5px] font-semibold text-[#111715]">
              Institution details
            </h2>
            <p className="mt-0.5 text-[11px] text-[#68736E]">
              {completedSteps} of 5 steps complete
            </p>
          </div>

          {/* 5-step progress indicator */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {[step1Done, step2Done, step3Done, step4Done, step5Done].map(
              (done, idx) => (
                <span
                  key={idx}
                  className={`h-[5px] w-8 rounded-full transition-colors ${
                    done ? "bg-[#007942]" : "bg-[#E3EAE6]"
                  }`}
                />
              )
            )}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {/* Row 1: School / university name & Institution type */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="profile-school-name"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                School / university name{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                id="profile-school-name"
                type="text"
                required
                value={form.schoolName}
                onChange={(e) => handleChange("schoolName", e.target.value)}
                placeholder="Greenwood International School"
                className={inputBase(errors.schoolName)}
              />
              {errors.schoolName && (
                <p className="text-[10.5px] text-red-600">
                  {errors.schoolName}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="profile-institution-type"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                Institution type <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="profile-institution-type"
                  required
                  value={form.institutionType}
                  onChange={(e) =>
                    handleChange("institutionType", e.target.value)
                  }
                  className={`${inputBase(
                    errors.institutionType
                  )} appearance-none pr-10 ${
                    form.institutionType ? "text-[#0D1111]" : "text-[#9DA5A9]"
                  }`}
                >
                  <option value="">Select institution type</option>
                  {INSTITUTION_TYPES.map((type) => (
                    <option key={type} value={type} className="text-[#0D1111]">
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7A8488]"
                  strokeWidth={1.9}
                />
              </div>
              {errors.institutionType && (
                <p className="text-[10.5px] text-red-600">
                  {errors.institutionType}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Official email & Phone number */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="profile-contact-email"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                Official email address <span className="text-red-500">*</span>
              </label>
              <input
                id="profile-contact-email"
                type="email"
                required
                value={form.contactEmail}
                onChange={(e) => handleChange("contactEmail", e.target.value)}
                placeholder="admin@university.edu"
                className={inputBase(errors.contactEmail)}
              />
              {errors.contactEmail && (
                <p className="text-[10.5px] text-red-600">
                  {errors.contactEmail}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="profile-phone"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                Campus phone number <span className="text-red-500">*</span>
              </label>
              <input
                id="profile-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+1 (555) 234-5678"
                className={inputBase(errors.phone)}
              />
              {errors.phone && (
                <p className="text-[10.5px] text-red-600">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Row 3: School address */}
          <div className="space-y-1">
            <label
              htmlFor="profile-school-address"
              className="block text-[11.5px] font-semibold text-[#1D2224]"
            >
              Campus address <span className="text-red-500">*</span>
            </label>
            <input
              id="profile-school-address"
              type="text"
              required
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Enter street address or campus location"
              className={inputBase(errors.address)}
            />
            {errors.address && (
              <p className="text-[10.5px] text-red-600">{errors.address}</p>
            )}
          </div>

          {/* Row 4: City & Country */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="profile-city"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                City <span className="text-red-500">*</span>
              </label>
              <input
                id="profile-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => handleChange("city", e.target.value)}
                placeholder="Enter city"
                className={inputBase(errors.city)}
              />
              {errors.city && (
                <p className="text-[10.5px] text-red-600">{errors.city}</p>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="profile-country"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                Country <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="profile-country"
                  required
                  value={form.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  className={`${inputBase(errors.country)} appearance-none pr-10 ${
                    form.country ? "text-[#0D1111]" : "text-[#9DA5A9]"
                  }`}
                >
                  <option value="">Select country</option>
                  {COUNTRY_OPTIONS.map((country) => (
                    <option
                      key={country}
                      value={country}
                      className="text-[#0D1111]"
                    >
                      {country}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7A8488]"
                  strokeWidth={1.9}
                />
              </div>
              {errors.country && (
                <p className="text-[10.5px] text-red-600">{errors.country}</p>
              )}
            </div>
          </div>

          {/* Row 5: Website (optional) & About your school (optional) */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="profile-school-website"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                School website{" "}
                <span className="font-normal text-[#86908B]">(optional)</span>
              </label>
              <input
                id="profile-school-website"
                type="url"
                value={form.website}
                onChange={(e) => handleChange("website", e.target.value)}
                placeholder="https://"
                className={inputBase()}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="profile-about"
                className="block text-[11.5px] font-semibold text-[#1D2224]"
              >
                About your school{" "}
                <span className="font-normal text-[#86908B]">(optional)</span>
              </label>
              <input
                id="profile-about"
                type="text"
                value={form.about}
                onChange={(e) => handleChange("about", e.target.value)}
                placeholder="Tell us about your school or programs"
                className={inputBase()}
              />
            </div>
          </div>
        </div>

        {/* Footer action */}
        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="submit"
            className="inline-flex h-[38px] min-w-[168px] cursor-pointer items-center justify-center rounded-[8px] bg-[#007942] px-5 text-[12.5px] font-semibold text-white shadow-[0_1px_2px_rgba(0,121,66,0.18)] transition-colors hover:bg-[#006637] active:bg-[#00542d]"
          >
            Save profile
          </button>
        </div>
      </form>
    </div>
  );
}
