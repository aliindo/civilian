
"use server";

import { createClient } from "../supabase/server";

export async function registerUser(
  codename: string,
  inviteCode: string
) {
  const cleanCodename = codename.trim();
  const cleanInvite = inviteCode.trim();

  if (!/^[A-Za-z0-9_-]{3,24}$/.test(cleanCodename)) {
    return {
      success: false,
      message: "Invalid codename. Use 3-24 letters, numbers, _ or -.",
    };
  }

  if (!cleanInvite) {
    return {
      success: false,
      message: "Invitation code is required.",
    };
  }

  const supabase = await createClient();

  // Check invitation before creating an account
  const { data: validInvite, error: inviteError } =
    await supabase.rpc("check_invite", {
      p_invite_code: cleanInvite,
    });

  if (inviteError || !validInvite) {
    return {
      success: false,
      message: "Invalid or expired invitation code.",
    };
  }

  // Check whether a session already exists
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    return {
      success: false,
      message: "An account session already exists.",
    };
  }

  const { error: authError } =
    await supabase.auth.signInAnonymously();

  if (authError) {
    return {
      success: false,
      message: authError.message,
    };
  }

  const { error } = await supabase.rpc(
    "register_with_invite",
    {
      p_codename: cleanCodename,
      p_invite_code: cleanInvite,
    }
  );

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Welcome to CIVILIAN!",
  };
}

