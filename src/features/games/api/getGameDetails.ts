import type { RawgGameDetails } from "../rawg.types"
import type { GameDetails } from "../types"

const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export async function getGameDetails(id: string): Promise<GameDetails> {
	const response = await fetch(
		`https://api.rawg.io/api/games/${id}?key=${API_KEY}`
	)

	if (!response.ok) {
		throw new Error("Failed to fetch game details")
	}

	const game: RawgGameDetails = await response.json()

	return {
		id: game.id,
		name: game.name,
		description: game.description,
		description_raw: game.description_raw,
		background_image: game.background_image,
	}
}
