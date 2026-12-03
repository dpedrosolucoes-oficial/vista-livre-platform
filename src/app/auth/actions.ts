"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getOrigin() {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url) {
    throw new Error("SITE_URL_NOT_CONFIGURED");
  }
  return url.replace(/\\/$/, "");
}

export async function signInAction(formData: FormData) {
  const email = getText(formData, "email").toLowerCase();
  const password = getText(formData, "password");

  if (!email || !password) redirect("/login?error=missing-fields");

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) redirect("/login?error=invalid-credentials");
  redirect("/dashboard");
}

export async function signUpAction(formData: FormData) {
  const email = getText(formData, "email").toLowerCase();
  const password = getText(formData, "password");
  const confirmation = getText(formData, "password_confirmation");

  if (!email || !password || !confirmation) {
    redirect("/register?error=missing-fields");
  }
  if (password.length < 8) redirect("/register?error=weak-password");
  if (password !== confirmation) redirect("/register?error=password-mismatch");

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${getOrigin()}/auth/callback?next=/dashboard`,
    },
  });

  if (error) redirect("/register?error=registration-failed");
  if (data.session) redirect("/dashboard");
  redirect("/login?message=confirm-email");
}

export async function requestPasswordResetAction(formData: FormData) {
  const email = getText(formData, "email").toLowerCase();
  if (!email) redirect("/forgot-password?error=missing-fields");

  const supabase = await createSupabaseServerClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getOrigin()}/auth/callback?next=/auth/update-password`,
  });

  // Keep the response identical for existing and unknown email addresses.
  redirect("/forgot-password?message=if-account-exists");
}

export async function updatePasswordAction(formData: FormData) {
  const password = getText(formData, "password");
  const confirmation = getText(formData, "password_confirmation");

  if (password.length < 8) {
    redirect("/auth/update-password?error=weak-password");
  }
  if (password !== confirmation) {
    redirect("/auth/update-password?error=password-mismatch");
  }

  const supabase = await createSupabaseServerClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims?.sub) redirect("/login?error=session-expired");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect("/auth/update-password?error=update-failed");

  redirect("/login?message=password-updated");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login?message=signed-out");
}
