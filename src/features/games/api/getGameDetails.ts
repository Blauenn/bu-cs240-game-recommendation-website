import type { RawgGameDetails } from "../rawg.types"
import type { GameDetails } from "../types"
import { mapGame } from "./mapGames"

const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export async function getGameDetails(slug: string): Promise<GameDetails> {
	const response = await fetch(
		`https://api.rawg.io/api/games/${slug}?key=${API_KEY}`
	)

	if (!response.ok) {
		throw new Error("Failed to fetch game details")
	}

	const game: RawgGameDetails = await response.json()

	return {
		...mapGame(game),
		description: game.description,
		description_raw: game.description_raw,
	}
}
