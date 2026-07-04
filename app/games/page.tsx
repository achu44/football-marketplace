import Link from "next/link";

import { getGames } from "@/lib/games";
import { createClient } from "@/lib/supabase/server";

function formatKickoff(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export default async function GamesPage() {
  const [games, supabase] = await Promise.all([getGames(), createClient()]);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Games Schedule</h1>
          <p className="mt-2 text-sm text-gray-600">Upcoming college football games</p>
        </div>
        {user ? (
          <Link
            href="/games/new"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Add game
          </Link>
        ) : (
          <Link
            href="/login?next=/games/new"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Sign in to add a game
          </Link>
        )}
      </div>

      {games.length === 0 ? (
        <p className="mt-12 text-center text-gray-500">No games scheduled yet.</p>
      ) : (
        <ul className="mt-8 divide-y divide-gray-200 rounded-lg border border-gray-200">
          {games.map((game) => (
            <li key={game.id} className="px-6 py-4">
              <p className="text-lg font-semibold text-gray-900">
                {game.awayTeam} @ {game.homeTeam}
              </p>
              <p className="mt-1 text-sm text-gray-600">{formatKickoff(game.kickoffAt)}</p>
              <p className="mt-1 text-sm text-gray-500">
                {game.venue} · Season {game.season}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
