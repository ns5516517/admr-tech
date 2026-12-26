"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Button, type ActionStatus } from "@/components/button";
import { fieldSurface, useShake } from "@/components/field";
import { Input } from "@/components/input";
import { Select } from "@/components/select";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const MAX_MESSAGE_LENGTH = 600;

const SERVICE_OPTIONS = [
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "brand-strategy", label: "Brand Strategy & Creatives" },
  { value: "media-planning", label: "Media Planning & Buying" },
  { value: "public-relations", label: "Public Relations" },
  { value: "celebrity-influencer", label: "Celebrity & Influencer" },
  { value: "event-management", label: "Event Management" },
];

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0].value);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<ActionStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const messageShakeRef = useShake<HTMLDivElement>(Boolean(errors.message));

  const clearError = (field: keyof FormErrors) => {
    if (!errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please tell us a little about your project.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("pending");

    window.setTimeout(() => {
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 800);
  };

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="bg-background pt-[clamp(2.5rem,5.5vw,4.5rem)] pb-[clamp(1.25rem,2.5vw,2rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="grid items-stretch gap-[clamp(1.25rem,2.5vw,2rem)] lg:grid-cols-12">
          {/* Left editorial image card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="group relative aspect-4/3 overflow-hidden rounded-3xl border border-border/50 bg-secondary sm:aspect-16/10 lg:col-span-5 lg:aspect-auto lg:min-h-full"
          >
            <Image
              src="/images/who-we-are-office.jpg"
              alt="ADMR Technologies sunlit studio workspace"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          {/* Right theme-matched form card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="rounded-3xl border border-border/50 bg-card p-[clamp(1.5rem,3.5vw,3rem)] text-card-foreground lg:col-span-7"
          >
            <div className="mb-[clamp(1.5rem,2.8vw,2.25rem)] space-y-2">
              <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
                Start a Conversation
              </p>
              <h2
                id="contact-form-heading"
                className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.025em] text-foreground"
              >
                Get in{" "}
                <span className="font-serif text-[1.06em] font-normal italic text-primary">
                  touch.
                </span>
              </h2>
              <p className="max-w-lg text-[clamp(0.875rem,1.05vw,0.95rem)] leading-relaxed text-muted-foreground">
                Share a few details about your goals and our team will get back
                to you promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <FieldGroup className="gap-[clamp(1rem,1.8vw,1.35rem)]">
                <div className="grid gap-[clamp(1rem,1.8vw,1.25rem)] sm:grid-cols-2">
                  <Field
                    className="gap-1.5"
                    data-invalid={Boolean(errors.name)}
                  >
                    <FieldLabel
                      htmlFor="contact-name"
                      className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
                    >
                      Name
                      <span aria-hidden="true" className="text-primary">
                        *
                      </span>
                    </FieldLabel>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      value={name}
                      onValueChange={(val) => {
                        setName(val);
                        clearError("name");
                      }}
                      error={errors.name}
                      clearable
                      size="md"
                      className="gap-0"
                    />
                  </Field>

                  <Field className="gap-1.5">
                    <FieldLabel
                      htmlFor="contact-phone"
                      className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
                    >
                      Phone
                    </FieldLabel>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      value={phone}
                      onValueChange={setPhone}
                      clearable
                      size="md"
                      className="gap-0"
                    />
                  </Field>
                </div>

                <div className="grid gap-[clamp(1rem,1.8vw,1.25rem)] sm:grid-cols-2">
                  <Field
                    className="gap-1.5"
                    data-invalid={Boolean(errors.email)}
                  >
                    <FieldLabel
                      htmlFor="contact-email"
                      className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
                    >
                      Email
                      <span aria-hidden="true" className="text-primary">
                        *
                      </span>
                    </FieldLabel>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      value={email}
                      onValueChange={(val) => {
                        setEmail(val);
                        clearError("email");
                      }}
                      error={errors.email}
                      clearable
                      size="md"
                      className="gap-0"
                    />
                  </Field>

                  <Field className="gap-1.5">
                    <FieldLabel
                      htmlFor="contact-service"
                      className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
                    >
                      Service
                    </FieldLabel>
                    <Select
                      id="contact-service"
                      label="Service"
                      hideLabel
                      options={SERVICE_OPTIONS}
                      value={service}
                      onValueChange={setService}
                      size="md"
                      className="gap-0"
                    />
                  </Field>
                </div>

                <Field className="gap-1.5">
                  <FieldLabel
                    htmlFor="contact-subject"
                    className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
                  >
                    Subject
                  </FieldLabel>
                  <Input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Campaign launch, brand strategy, media buying..."
                    value={subject}
                    onValueChange={setSubject}
                    clearable
                    size="md"
                    className="gap-0"
                  />
                </Field>

                <Field
                  className="gap-1.5"
                  data-invalid={Boolean(errors.message)}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <FieldLabel
                      htmlFor="contact-message"
                      className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
                    >
                      Message
                      <span aria-hidden="true" className="text-primary">
                        *
                      </span>
                    </FieldLabel>
                    <span className="text-[11px] text-muted-foreground tabular-nums">
                      {message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <div
                    ref={messageShakeRef}
                    className={cn(
                      fieldSurface({
                        invalid: Boolean(errors.message),
                        round: false,
                      }),
                      "items-start"
                    )}
                  >
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      maxLength={MAX_MESSAGE_LENGTH}
                      placeholder="Tell us about your brand, timeline, and objectives..."
                      value={message}
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearError("message");
                      }}
                      className="min-h-28 w-full resize-y bg-transparent px-4 py-3 text-[16px] leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/70 sm:text-[13.5px]"
                    />
                  </div>
                  {errors.message && (
                    <FieldError
                      id="contact-message-error"
                      className="pl-3 text-[12.5px] text-destructive"
                    >
                      {errors.message}
                    </FieldError>
                  )}
                </Field>

                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    status={status}
                    statusLabels={{
                      idle: "Send message",
                      pending: "Sending",
                      success: "Message sent",
                      error: "Check fields",
                    }}
                    onReset={() => setStatus("idle")}
                    className="h-11 w-full px-7 text-[13.5px] font-semibold sm:w-auto"
                    trailingIcon={
                      status === "idle" ? (
                        <ArrowRight className="size-4" />
                      ) : undefined
                    }
                  >
                    Send message
                  </Button>
                </div>
              </FieldGroup>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
