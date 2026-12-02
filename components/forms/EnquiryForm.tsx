"use client";

import { useEffect, useId, useRef, useState } from "react";
// Direct imports (not "@/content"): this is a client component, and the index would ship
// every page's copy to the browser.
import { enquiry } from "@/content/admissions";
import { school } from "@/content/school";
import { stages } from "@/content/stages";
import type { EnquiryType } from "@/content/types";
import {
  ENQUIRY_FIELDS,
  HONEYPOT,
  START_OPTIONS,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { DemoNotice } from "./DemoNotice";

type Props = {
  defaultType?: EnquiryType;
  /** Shown in the success panel. */
  nextSteps?: string[];
};

type Status = "idle" | "submitting" | "success" | "error";

const labels: Record<EnquiryField, string> = {
  enquiryType: "What is your enquiry about?",
  parentName: "Your name",
  phone: "Phone or WhatsApp number",
  email: "Email address",
  childName: "Child's name",
  childClass: "Class your child would join",
  startTerm: "When would your child start?",
  message: "Anything else we should know?",
  consent: "Consent",
};

/** Custom chevron so both selects look the same in every browser. */
const selectCls = "appearance-none bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-12";
const selectStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
};

const inputCls =
  "mt-2 block w-full min-h-12 rounded-btn border bg-white px-4 py-3 text-base text-text placeholder:text-muted/70 transition-colors focus:border-brand focus-visible:outline-3 focus-visible:outline-offset-1";

/**
 * Admissions enquiry form.
 * - Works without JavaScript (posts to /api/enquiry and redirects).
 * - With JavaScript: validates on submit and on blur, shows an error summary, then posts JSON.
 * - Spam protection: hidden honeypot field + minimum fill time (checked on the server).
 */
export function EnquiryForm({ defaultType = "admission", nextSteps }: Props) {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const startedAt = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const read = () => {
    const fd = new FormData(formRef.current!);
    const obj: Record<string, unknown> = Object.fromEntries(fd.entries());
    obj.consent = fd.get("consent") === "on";
    return obj;
  };

  // After the first submit attempt, re-check a field when the user leaves it.
  const onBlur = (field: EnquiryField) => {
    if (!submitted) return;
    const result = validateEnquiry(read());
    setErrors((prev) => {
      const next = { ...prev };
      const msg = result.ok ? undefined : result.errors[field];
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const input = read();
    const result = validateEnquiry(input);
    if (!result.ok) {
      setErrors(result.errors);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setFirstName(result.data.parentName.split(/\s+/)[0]);
        setStatus("success");
      } else if (res.status === 422 && body.errors) {
        setErrors(body.errors);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-card border border-border bg-white p-6 sm:p-10" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-accent">
          <Icon name="shield" className="h-7 w-7" />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-5 text-[1.75rem] focus-visible:outline-none">
          {enquiry.success.heading.replace("{name}", firstName)}
        </h3>
        <p className="mt-3 text-muted">{enquiry.success.text}</p>
        <DemoNotice text={enquiry.demoNotice} className="mt-5" />
        {nextSteps && (
          <ol className="mt-6 space-y-3">
            {nextSteps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ivory text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-6 flex flex-wrap gap-3">
          <a href={`tel:${school.phones[1]?.tel ?? school.phones[0].tel}`} className={buttonClass("outline")}>
            <Icon name="phone" className="h-5 w-5" /> {school.phones[1]?.display ?? school.phones[0].display}
          </a>
          <a href={`https://wa.me/${school.whatsapp.e164}`} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
            <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
          </a>
        </p>
      </div>
    );
  }

  const errorList = ENQUIRY_FIELDS.filter((f) => errors[f]);
  const describedBy = (f: EnquiryField, hint?: boolean) =>
    [hint ? id(`${f}-hint`) : "", errors[f] ? id(`${f}-error`) : ""].filter(Boolean).join(" ") || undefined;
  const fieldBorder = (f: EnquiryField) => (errors[f] ? "border-terracotta-ink border-2" : "border-border");
  const errorText = (f: EnquiryField) =>
    errors[f] ? (
      <p id={id(`${f}-error`)} className="mt-2 flex items-start gap-1.5 text-[0.9375rem] font-medium text-terracotta-ink">
        <span aria-hidden="true" className="font-bold">!</span>
        {errors[f]}
      </p>
    ) : null;
  const optional = <span className="ml-1 font-normal text-muted">(optional)</span>;

  return (
    <form
      ref={formRef}
      action="/api/enquiry"
      method="post"
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-card border border-border bg-white p-6 sm:p-10"
    >
      <DemoNotice text={enquiry.demoNotice} className="mb-8" />
      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby={id("summary-title")}
          className="mb-8 rounded-btn border-2 border-terracotta-ink bg-ivory p-5"
        >
          <h3 id={id("summary-title")} className="font-sans text-lg font-bold text-terracotta-ink">
            {errorList.length === 1 ? "There is a problem with 1 answer" : `There are problems with ${errorList.length} answers`}
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#${id(f)}`} className="font-medium text-brand underline underline-offset-2">
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="mb-8 rounded-btn border-2 border-terracotta-ink bg-ivory p-5">
          <p className="font-bold text-terracotta-ink">Sorry, your enquiry didn&apos;t send.</p>
          <p className="mt-1">
            Please try again in a moment, or call us on{" "}
            <a href={`tel:${school.phones[0].tel}`} className="font-bold text-brand underline">
              {school.phones[0].display}
            </a>
            .
          </p>
        </div>
      )}

      <fieldset aria-describedby={describedBy("enquiryType")}>
        <legend className="font-bold text-text">{labels.enquiryType}</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {enquiry.types.map((t, i) => (
            <label
              key={t.value}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-btn border border-border px-4 py-3 transition-colors has-[:checked]:border-brand has-[:checked]:bg-ivory"
            >
              <input
                type="radio"
                name="enquiryType"
                value={t.value}
                defaultChecked={t.value === defaultType}
                id={i === 0 ? id("enquiryType") : undefined}
                className="h-5 w-5 accent-[var(--color-brand)]"
              />
              <span className="font-medium">{t.label}</span>
            </label>
          ))}
        </div>
        {errorText("enquiryType")}
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("parentName")} className="font-bold">{labels.parentName}</label>
          <input
            id={id("parentName")}
            name="parentName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.parentName ? true : undefined}
            aria-describedby={describedBy("parentName")}
            onBlur={() => onBlur("parentName")}
            className={`${inputCls} ${fieldBorder("parentName")}`}
          />
          {errorText("parentName")}
        </div>
        <div>
          <label htmlFor={id("phone")} className="font-bold">{labels.phone}</label>
          <p id={id("phone-hint")} className="mt-1 text-sm text-muted">For example 024 555 0142</p>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone", true)}
            onBlur={() => onBlur("phone")}
            className={`${inputCls} ${fieldBorder("phone")}`}
          />
          {errorText("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("email")} className="font-bold">
            {labels.email}
            {optional}
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            onBlur={() => onBlur("email")}
            className={`${inputCls} ${fieldBorder("email")}`}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor={id("childName")} className="font-bold">{labels.childName}</label>
          <input
            id={id("childName")}
            name="childName"
            type="text"
            autoComplete="off"
            required
            aria-invalid={errors.childName ? true : undefined}
            aria-describedby={describedBy("childName")}
            onBlur={() => onBlur("childName")}
            className={`${inputCls} ${fieldBorder("childName")}`}
          />
          {errorText("childName")}
        </div>
        <div>
          <label htmlFor={id("childClass")} className="font-bold">{labels.childClass}</label>
          <select
            id={id("childClass")}
            name="childClass"
            required
            defaultValue=""
            aria-invalid={errors.childClass ? true : undefined}
            aria-describedby={describedBy("childClass")}
            onBlur={() => onBlur("childClass")}
            className={`${inputCls} ${fieldBorder("childClass")} ${selectCls}`}
            style={selectStyle}
          >
            <option value="" disabled>
              Choose a class
            </option>
            {stages.map((s) => (
              <optgroup key={s.id} label={`${s.name} (${s.ages.replace(/^Ages /, "")})`}>
                {s.classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errorText("childClass")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("startTerm")} className="font-bold">
            {labels.startTerm}
            {optional}
          </label>
          <select
            id={id("startTerm")}
            name="startTerm"
            defaultValue=""
            aria-invalid={errors.startTerm ? true : undefined}
            aria-describedby={describedBy("startTerm")}
            className={`${inputCls} ${fieldBorder("startTerm")} ${selectCls}`}
            style={selectStyle}
          >
            <option value="">Choose a start date</option>
            {START_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errorText("startTerm")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className="font-bold">
            {labels.message}
            {optional}
          </label>
          <textarea
            id={id("message")}
            name="message"
            rows={4}
            maxLength={1000}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            onBlur={() => onBlur("message")}
            className={`${inputCls} ${fieldBorder("message")} resize-y`}
          />
          {errorText("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill every field. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={id(HONEYPOT)}>Leave this field empty</label>
        <input id={id(HONEYPOT)} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      <div className="mt-8">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy("consent")}
            onChange={() => onBlur("consent")}
            className="mt-0.5 h-6 w-6 shrink-0 accent-[var(--color-brand)]"
          />
          <span>{enquiry.consent}</span>
        </label>
        {errorText("consent")}
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.9375rem] text-muted">We reply {enquiry.responseTime}.</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={buttonClass("accent", "w-full px-8 text-base disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
        >
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
