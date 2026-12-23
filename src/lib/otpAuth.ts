import { supabase } from './supabase';

export async function sendEmailOtp(email: string) {
  return supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(),
    options: { shouldCreateUser: true },
  });
}

export async function verifyEmailOtp(email: string, token: string) {
  return supabase.auth.verifyOtp({
    email: email.trim().toLowerCase(),
    token: token.trim(),
    type: 'email',
  });
}

export async function getOtpSessionUser() {
  const { data, error } = await supabase.auth.getUser();
  return { user: data.user ?? null, error };
}

export async function signOutOtp() {
  return supabase.auth.signOut();
}
