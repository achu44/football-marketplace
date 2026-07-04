import { z } from "zod";

export const gameSchema = z.object({
  homeTeam: z.string().min(1, "Home team is required"),
  awayTeam: z.string().min(1, "Away team is required"),
  venue: z.string().min(1, "Venue is required"),
  season: z.string().min(1, "Season is required"),
  kickoffAt: z.coerce.date(),
});

export type GameInput = z.infer<typeof gameSchema>;
