import type { User as SupabaseUser } from "@supabase/supabase-js";

import { prisma } from "@/lib/prisma";
import { emailSchema } from "@/lib/validations/auth";

export async function syncUserFromAuth(supabaseUser: SupabaseUser) {
  const email = supabaseUser.email;

  if (!email || !emailSchema.safeParse(email).success) {
    throw new Error("Authenticated user must have a valid email address");
  }

  const normalizedEmail = email.toLowerCase();
  const displayName =
    (supabaseUser.user_metadata?.display_name as string | undefined) ??
    normalizedEmail.split("@")[0];

  return prisma.user.upsert({
    where: { eduEmail: normalizedEmail },
    update: { displayName },
    create: {
      eduEmail: normalizedEmail,
      displayName,
    },
  });
}
