"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select } from "@/components/ui/select";
import { CANTONS } from "@/data/cantons";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { bookingFormContent } from "@/lib/booking/content";
import {
  createDiagnosticLeadSubmission,
  type DiagnosticLeadSubmitHandler,
} from "@/lib/booking/submission";
import {
  diagnosticBookingSchema,
  type DiagnosticBookingValues,
} from "@/lib/booking/validation";
import type { DiagnosticSession } from "@/types/diagnostic";

type DiagnosticBookingFormProps = {
  defaultValues?: Partial<
    Pick<DiagnosticBookingValues, "firstName" | "email" | "canton">
  >;
  diagnosticSession: DiagnosticSession;
  onSubmit?: DiagnosticLeadSubmitHandler;
};

type SubmissionStatus = "idle" | "success" | "error";

export function DiagnosticBookingForm({
  defaultValues,
  diagnosticSession,
  onSubmit,
}: DiagnosticBookingFormProps) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<DiagnosticBookingValues>({
    resolver: zodResolver(diagnosticBookingSchema),
    mode: "onTouched",
    defaultValues: {
      lastName: "",
      firstName: defaultValues?.firstName ?? "",
      phone: "",
      email: defaultValues?.email ?? "",
      canton: defaultValues?.canton ?? "",
      privacyConsent: false,
      marketingConsent: false,
    },
  });

  async function handleValidSubmit(values: DiagnosticBookingValues) {
    setStatus("idle");

    try {
      const submission = createDiagnosticLeadSubmission(values, diagnosticSession);
      await onSubmit?.(submission);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      noValidate
      onChange={() => {
        if (status !== "idle") setStatus("idle");
      }}
      onSubmit={handleSubmit(handleValidSubmit, () => setStatus("idle"))}
      className="rounded-2xl border border-border bg-surface p-5 shadow-lg sm:p-7"
    >
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="booking-last-name">
              {bookingFormContent.fields.lastName.label}
            </FieldLabel>
            <Input
              id="booking-last-name"
              autoComplete="family-name"
              required
              controlSize="lg"
              placeholder={bookingFormContent.fields.lastName.placeholder}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? "booking-last-name-error" : undefined}
              {...register("lastName")}
            />
            <FieldError id="booking-last-name-error">
              {errors.lastName?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor="booking-first-name">
              {bookingFormContent.fields.firstName.label}
            </FieldLabel>
            <Input
              id="booking-first-name"
              autoComplete="given-name"
              required
              controlSize="lg"
              placeholder={bookingFormContent.fields.firstName.placeholder}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? "booking-first-name-error" : undefined}
              {...register("firstName")}
            />
            <FieldError id="booking-first-name-error">
              {errors.firstName?.message}
            </FieldError>
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="booking-phone">
            {bookingFormContent.fields.phone.label}
          </FieldLabel>
          <Input
            id="booking-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            controlSize="lg"
            placeholder={bookingFormContent.fields.phone.placeholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={`booking-phone-description${errors.phone ? " booking-phone-error" : ""}`}
            {...register("phone")}
          />
          <FieldDescription id="booking-phone-description">
            {bookingFormContent.fields.phone.description}
          </FieldDescription>
          <FieldError id="booking-phone-error">{errors.phone?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="booking-email">
            {bookingFormContent.fields.email.label}
          </FieldLabel>
          <Input
            id="booking-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            controlSize="lg"
            placeholder={bookingFormContent.fields.email.placeholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "booking-email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="booking-email-error">{errors.email?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="booking-canton">
            {bookingFormContent.fields.canton.label}
          </FieldLabel>
          <Select
            id="booking-canton"
            required
            controlSize="lg"
            aria-invalid={Boolean(errors.canton)}
            aria-describedby={errors.canton ? "booking-canton-error" : undefined}
            {...register("canton")}
          >
            <option value="" disabled>
              {bookingFormContent.fields.canton.placeholder}
            </option>
            {CANTONS.map((canton) => (
              <option key={canton.id} value={canton.label}>
                {canton.label}
              </option>
            ))}
          </Select>
          <FieldError id="booking-canton-error">{errors.canton?.message}</FieldError>
        </Field>

        <Field>
          <div className="flex items-start gap-3 rounded-lg border border-border bg-surface-subtle p-4">
            <Checkbox
              id="booking-privacy-consent"
              required
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={`booking-consent-description${errors.privacyConsent ? " booking-consent-error" : ""}`}
              wrapperClassName="mt-0.5"
              {...register("privacyConsent")}
            />
            <div>
              <label
                htmlFor="booking-privacy-consent"
                className="cursor-pointer text-sm leading-6 text-foreground"
              >
                {bookingFormContent.fields.consent.label}
              </label>
              <p
                id="booking-consent-description"
                className="mt-1 block text-xs leading-5 text-muted-foreground"
              >
                {bookingFormContent.fields.consent.description}{" "}
                <Link
                  href="/politique-de-confidentialite"
                  className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
                >
                  {bookingFormContent.fields.privacyLink}
                </Link>
                .
              </p>
            </div>
          </div>
          <FieldError id="booking-consent-error">
            {errors.privacyConsent?.message}
          </FieldError>
        </Field>

        <Field>
          <div className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4">
            <Checkbox
              id="booking-marketing-consent"
              aria-describedby="booking-marketing-description"
              wrapperClassName="mt-0.5"
              {...register("marketingConsent")}
            />
            <div>
              <label
                htmlFor="booking-marketing-consent"
                className="cursor-pointer text-sm leading-6 text-foreground"
              >
                {bookingFormContent.fields.marketing.label}
              </label>
              <p
                id="booking-marketing-description"
                className="mt-1 text-xs leading-5 text-muted-foreground"
              >
                {bookingFormContent.fields.marketing.description}
              </p>
            </div>
          </div>
        </Field>
      </FieldGroup>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-6 w-full">
        {isSubmitting ? bookingFormContent.submitting : bookingFormContent.submit}
        <span aria-hidden="true">→</span>
      </Button>

      <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
        <Link
          href="/politique-de-confidentialite"
          className="underline underline-offset-2 hover:text-foreground"
        >
          {bookingFormContent.fields.privacyLink}
        </Link>{" "}
        ·{" "}
        <Link
          href="/mentions-legales"
          className="underline underline-offset-2 hover:text-foreground"
        >
          {bookingFormContent.fields.legalLink}
        </Link>
      </p>

      <div className="mt-4 min-h-12" aria-live="polite">
        {status === "success" ? (
          <div className="rounded-md border border-success/15 bg-success-soft px-3.5 py-3 text-sm text-success-foreground">
            <strong className="block font-semibold">
              {bookingFormContent.success.title}
            </strong>
            <span className="mt-1 block text-xs leading-5">
              {bookingFormContent.success.description}
            </span>
          </div>
        ) : null}
        {status === "error" ? (
          <p role="alert" className="text-sm font-medium text-danger">
            {bookingFormContent.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
