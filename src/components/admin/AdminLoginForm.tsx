"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { adminCopy } from "@/data/admin";
import { Button } from "@/components/ui/button";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(160),
  password: z.string().min(1, "Enter your password").max(128),
});
type Values = z.infer<typeof loginSchema>;

export function AdminLoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(loginSchema) });

  const submit = handleSubmit(async (values) => {
    setServerError("");
    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify(values),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null) as { error?: string } | null;
        setServerError(body?.error ?? adminCopy.loginError);
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setServerError(adminCopy.loginError);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="admin-email" className="text-sm font-semibold">Email</label>
        <input id="admin-email" type="email" autoComplete="username" {...register("email")} aria-invalid={!!errors.email} className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
        {errors.email ? <p role="alert" className="text-sm text-destructive">{errors.email.message}</p> : null}
      </div>
      <div className="space-y-2">
        <label htmlFor="admin-password" className="text-sm font-semibold">Password</label>
        <div className="relative">
          <input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" {...register("password")} aria-invalid={!!errors.password} className="h-12 w-full rounded-xl border border-input bg-background px-4 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
          <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center text-muted-foreground hover:text-foreground">
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        {errors.password ? <p role="alert" className="text-sm text-destructive">{errors.password.message}</p> : null}
      </div>
      {serverError ? <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">{serverError}</p> : null}
      <Button type="submit" size="xl" variant="brand" className="w-full" disabled={isSubmitting}>
        <LockKeyhole />
        {isSubmitting ? "Signing in…" : adminCopy.signIn}
      </Button>
      <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
        Admin access is restricted to seeded accounts.
      </p>
    </form>
  );
}
