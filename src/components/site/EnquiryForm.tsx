"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enquiryFormCopy, enquiryTypes, type EnquiryType } from "@/data/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  email: z.string().trim().email("Enter a valid business email").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/, "Enter a valid phone number"),
  type: z.string().min(1),
  product: z.string().trim().max(160),
  quantity: z.string().trim().max(40),
  region: z.string().trim().max(120),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(1000),
  /** Honeypot: real visitors never see this field. */
  website: z.string().max(200).optional(),
});

type Values = z.infer<typeof schema>;
type EnquirySource = "contact" | "product" | "distributor" | "cta" | "other";

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const control = "h-11 rounded-lg bg-background";

/**
 * Stores submitted enquiries through /api/contact so they appear in the admin
 * dashboard. No email is sent; the success copy says so explicitly.
 */
export function EnquiryForm({
  defaultType = "general",
  defaultProduct = "",
  lockType = false,
  submitLabel = "Send Enquiry",
  source = "contact",
}: {
  defaultType?: EnquiryType;
  defaultProduct?: string;
  lockType?: boolean;
  submitLabel?: string;
  source?: EnquirySource;
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      type: defaultType,
      product: defaultProduct,
      quantity: "",
      region: "",
      message: "",
    },
  });

  useEffect(() => {
    setValue("type", defaultType);
  }, [defaultType, setValue]);

  const type = watch("type");

  const onValid = async (values: Values) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setSubmitError(payload.error ?? enquiryFormCopy.submitError);
        toast.error(enquiryFormCopy.submitError);
        return;
      }
      setSent(true);
      toast.success(enquiryFormCopy.successTitle);
    } catch {
      setSubmitError(enquiryFormCopy.submitError);
      toast.error(enquiryFormCopy.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div
        className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-8"
        role="status"
      >
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-2xl font-extrabold">{enquiryFormCopy.successTitle}</h3>
        <p className="text-muted-foreground">{enquiryFormCopy.successMessage}</p>
        <Button
          variant="soft"
          size="pill"
          onClick={() => {
            reset();
            setSent(false);
          }}
        >
          {enquiryFormCopy.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="grid gap-5 sm:grid-cols-2">
      <input
        type="hidden"
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
        {...register("website")}
      />
      <Field id="name" label="Full name" error={errors.name?.message}>
        <Input
          id="name"
          autoComplete="name"
          className={control}
          aria-invalid={!!errors.name}
          {...register("name")}
        />
      </Field>
      <Field id="company" label="Company" error={errors.company?.message}>
        <Input
          id="company"
          autoComplete="organization"
          className={control}
          aria-invalid={!!errors.company}
          {...register("company")}
        />
      </Field>
      <Field id="email" label="Business email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          className={control}
          aria-invalid={!!errors.email}
          {...register("email")}
        />
      </Field>
      <Field id="phone" label="Phone" error={errors.phone?.message}>
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          className={control}
          aria-invalid={!!errors.phone}
          {...register("phone")}
        />
      </Field>
      {lockType ? (
        <input type="hidden" {...register("type")} />
      ) : (
        <Field id="type" label="Enquiry type" className="sm:col-span-2">
          <select
            id="type"
            className="h-11 w-full cursor-pointer rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            {...register("type")}
          >
            {enquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
      )}
      {type === "bulk" ? (
        <>
          <Field id="product" label="Product or model (optional)">
            <Input
              id="product"
              className={control}
              placeholder="e.g. Sentinel Low SK-1101"
              {...register("product")}
            />
          </Field>
          <Field id="quantity" label="Approximate quantity (optional)">
            <Input
              id="quantity"
              className={control}
              placeholder="e.g. 500 pairs"
              {...register("quantity")}
            />
          </Field>
        </>
      ) : null}
      {type === "distributor" ? (
        <Field id="region" label="Region you cover (optional)" className="sm:col-span-2">
          <Input
            id="region"
            className={control}
            placeholder="City, state or territory"
            {...register("region")}
          />
        </Field>
      ) : null}
      <Field
        id="message"
        label="Your requirement"
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        <Textarea
          id="message"
          rows={5}
          className="rounded-lg bg-background"
          aria-invalid={!!errors.message}
          placeholder="Models, sizes, quantities, delivery location or any questions."
          {...register("message")}
        />
      </Field>
      <div className="sm:col-span-2 space-y-3">
        {submitError ? (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {submitError}
          </p>
        ) : null}
        <Button
          type="submit"
          variant="brand"
          size="xl"
          className="w-full sm:w-auto"
          disabled={submitting}
        >
          {submitting ? enquiryFormCopy.sending : submitLabel}
          <Send />
        </Button>
      </div>
    </form>
  );
}
