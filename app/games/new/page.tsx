import { redirect } from "next/navigation";

import { GameForm } from "@/app/games/new/_components/game-form";
import { createClient } from "@/lib/supabase/server";

export default async function NewGamePage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/games/new");
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-12">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add game</h1>
          <p className="mt-2 text-sm text-gray-600">Add a game to the schedule.</p>
        </div>
        <GameForm />
      </div>
    </main>
  );
}
