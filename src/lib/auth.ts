import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export interface UserProfile {
  id: string;
  username: string;
  created_at: string;
}

const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

export function validateUsername(username: string): string | null {
  if (!USERNAME_REGEX.test(username)) {
    return "Username must be 3–20 characters (letters, numbers, underscores only).";
  }
  return null;
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", username)
    .maybeSingle();

  if (error) {
    throw new Error("Could not check username availability.");
  }
  return !data;
}

export async function signInWithEmail(email: string, password: string) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.message.toLowerCase().includes("email not confirmed")) {
      throw new Error("Please confirm your email address before signing in.");
    }
    if (error.message.toLowerCase().includes("invalid login credentials")) {
      throw new Error("Invalid email or password.");
    }
    throw new Error(error.message);
  }
  return data;
}

export async function signUpWithEmail(
  email: string,
  password: string,
  username: string
) {
  const validationError = validateUsername(username);
  if (validationError) {
    throw new Error(validationError);
  }

  const available = await isUsernameAvailable(username);
  if (!available) {
    throw new Error("That username is taken");
  }

  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (data.user) {
    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      username,
    });
    if (profileError) {
      if (profileError.code === "23505") {
        throw new Error("That username is taken");
      }
      throw new Error(profileError.message);
    }
  }

  return data;
}

export async function signOut() {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}

export async function getCurrentUserAndProfile(): Promise<{
  user: User | null;
  profile: UserProfile | null;
}> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, created_at")
    .eq("id", user.id)
    .maybeSingle();

  return { user, profile: profile ?? null };
}

export function onAuthStateChange(callback: () => void) {
  const supabase = createClient();
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(() => {
    callback();
  });
  return () => subscription.unsubscribe();
}
