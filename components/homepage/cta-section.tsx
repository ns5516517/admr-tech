"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Button, type ActionStatus } from "@/components/button";
import { Input } from "@/components/input";
import { PillSelect } from "@/components/pill-select";
import { Select } from "@/components/select";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

const EASE = [0.22, 1, 0.36, 1] as const;

const NEEDS_OPTIONS = [
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "brand-strategy", label: "Brand Strategy & Creatives" },
  { value: "media-planning", label: "Media Planning & Buying" },
  { value: "public-relations", label: "Public Relations" },
  { value: "celebrity-influencer", label: "Celebrity & Influencer" },
  { value: "event-management", label: "Event Management" },
];

export function CtaSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState(NEEDS_OPTIONS[0].value);
  const [status, setStatus] = useState<ActionStatus>("idle");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setEmailError("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setEmailError("");
    setStatus("pending");

    window.setTimeout(() => {
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
    }, 800);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-x-clip py-16 sm:py-22 lg:py-28"
    >
      {/* Same exact hero background image, horizontally inverted (-scale-x-100) */}
      <div
        aria-hidden="true"
        className="dark pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-background"
      >
        <Image
          src="/images/hero-bg-hd.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-scale-x-100 object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-2.5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="dark space-y-4 text-center text-foreground"
        >
          <p className="text-[10.5px] font-semibold tracking-[0.22em] text-primary uppercase sm:text-[11px]">
            Let&apos;s Move Your Brand Forward
          </p>
          <h2 className="font-display text-[3rem] leading-[0.98] font-bold tracking-[-0.03em] sm:text-[4rem] lg:text-[5rem] xl:text-[5.5rem]">
            Let&apos;s build
            <br />
            what&apos;s{" "}
            <span className="font-serif text-[1.06em] leading-[0.95] font-normal italic text-primary">
              next.
            </span>
          </h2>
          <p className="mx-auto max-w-md text-[13.5px] leading-relaxed text-muted-foreground sm:text-[15px]">
            The right media. The right message. The right momentum.
          </p>
        </motion.div>

        {/* Light-surface form matching both PDFs */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="mx-auto mt-9 max-w-md sm:max-w-lg lg:mt-11 lg:max-w-5xl"
        >
          {/* Mobile / Tablet card matching mobile PDF */}
          <div className="rounded-3xl border border-border bg-secondary p-5 text-secondary-foreground lg:hidden">
            <FieldGroup className="gap-4">
              <Field className="gap-1.5">
                <FieldLabel
                  htmlFor="mobile-name"
                  className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"
                >
                  Name
                </FieldLabel>
                <Input
                  id="mobile-name"
                  placeholder="Your name"
                  value={name}
                  onValueChange={setName}
                  size="md"
                  className="gap-0"
                />
              </Field>

              <Field className="gap-1.5">
                <FieldLabel
                  htmlFor="mobile-phone"
                  className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"
                >
                  Phone
                </FieldLabel>
                <Input
                  id="mobile-phone"
                  type="tel"
                  placeholder="+91"
                  value={phone}
                  onValueChange={setPhone}
                  size="md"
                  className="gap-0"
                />
              </Field>

              <Field className="gap-1.5" data-invalid={Boolean(emailError)}>
                <FieldLabel
                  htmlFor="mobile-email"
                  className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"
                >
                  Email
                </FieldLabel>
                <Input
                  id="mobile-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onValueChange={(val) => {
                    setEmail(val);
                    if (emailError) setEmailError("");
                  }}
                  error={emailError || undefined}
                  size="md"
                  className="gap-0"
                />
              </Field>

              <Field className="gap-1.5">
                <FieldLabel
                  htmlFor="mobile-need"
                  className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"
                >
                  I need
                </FieldLabel>
                <Select
                  id="mobile-need"
                  label="I need"
                  hideLabel
                  options={NEEDS_OPTIONS}
                  value={need}
                  onValueChange={setNeed}
                  size="md"
                  className="gap-0"
                />
              </Field>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                status={status}
                statusLabels={{
                  idle: "Send enquiry",
                  pending: "Sending",
                  success: "Sent",
                  error: "Check email",
                }}
                onReset={() => setStatus("idle")}
                className="mt-1 h-12 w-full text-[13.5px] font-semibold"
                trailingIcon={
                  status === "idle" ? (
                    <ArrowRight className="size-3.5" />
                  ) : undefined
                }
              >
                Send enquiry
              </Button>
            </FieldGroup>
          </div>

          {/* Desktop single-row white pill bar matching web PDF 1:1 */}
          <div className="hidden lg:block">
            <div className="rounded-full bg-card p-1.5 text-card-foreground shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <FieldGroup className="flex-row items-center gap-0">
                <Field className="flex-1 justify-center gap-0.5 px-6 py-1.5">
                  <FieldLabel
                    htmlFor="desktop-name"
                    className="text-[9px] font-semibold tracking-[0.16em] text-muted-foreground uppercase"
                  >
                    Name
                  </FieldLabel>
                  <input
                    id="desktop-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-6 w-full bg-transparent text-[13px] font-medium text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                  />
                </Field>

                <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border/70" />

                <Field className="w-40 shrink-0 justify-center gap-0.5 px-5 py-1.5">
                  <FieldLabel
                    htmlFor="desktop-phone"
                    className="text-[9px] font-semibold tracking-[0.16em] text-muted-foreground uppercase"
                  >
                    Phone
                  </FieldLabel>
                  <input
                    id="desktop-phone"
                    type="tel"
                    placeholder="+91"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-6 w-full bg-transparent text-[13px] font-medium text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                  />
                </Field>

                <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border/70" />

                <Field
                  className="flex-1 justify-center gap-0.5 px-5 py-1.5"
                  data-invalid={Boolean(emailError)}
                >
                  <FieldLabel
                    htmlFor="desktop-email"
                    className="text-[9px] font-semibold tracking-[0.16em] text-muted-foreground uppercase"
                  >
                    Email
                  </FieldLabel>
                  <input
                    id="desktop-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    aria-invalid={emailError ? true : undefined}
                    className="h-6 w-full bg-transparent text-[13px] font-medium text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                  />
                </Field>

                <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border/70" />

                <Field className="w-56 shrink-0 justify-center gap-0.5 px-5 py-1.5">
                  <FieldLabel className="text-[9px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    I need
                  </FieldLabel>
                  <PillSelect
                    label="I need"
                    options={NEEDS_OPTIONS}
                    value={need}
                    onValueChange={setNeed}
                    block
                    borderless
                  />
                </Field>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  status={status}
                  statusLabels={{
                    idle: "Send enquiry",
                    pending: "Sending",
                    success: "Sent",
                    error: "Check email",
                  }}
                  onReset={() => setStatus("idle")}
                  className="h-12 shrink-0 px-7 text-[13px] font-semibold"
                  trailingIcon={
                    status === "idle" ? (
                      <ArrowRight className="size-3.5" />
                    ) : undefined
                  }
                >
                  Send enquiry
                </Button>
              </FieldGroup>
            </div>
            {emailError && (
              <FieldError className="mt-2.5 text-center text-xs text-destructive">
                {emailError}
              </FieldError>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
