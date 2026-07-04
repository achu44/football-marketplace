"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { gameSchema } from "@/lib/validations/game";

export async function createGameAction(formData: FormData): Promise<{ error?: string }> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to add a game." };
  }

  const parsed = gameSchema.safeParse({
    homeTeam: formData.get("homeTeam"),
    awayTeam: formData.get("awayTeam"),
    venue: formData.get("venue"),
    season: formData.get("season"),
    kickoffAt: formData.get("kickoffAt"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    await prisma.game.create({
      data: parsed.data,
    });
  } catch {
    return { error: "Failed to create game. Please try again." };
  }

  revalidatePath("/games");
  redirect("/games");
}
