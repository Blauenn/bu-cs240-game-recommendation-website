import type { RawgScreenshotsResponse } from "../rawg.types"
import type { GameScreenshotsResponse } from "../types"

const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export async function getGameScreenshots(
	id: string
): Promise<GameScreenshotsResponse> {
	const response = await fetch(
		`https://api.rawg.io/api/games/${id}/screenshots?key=${API_KEY}&page_size=20`
	)

	if (!response.ok) {
		throw new Error("Failed to fetch game screenshots")
	}

	const rawData: RawgScreenshotsResponse = await response.json()

	return {
		count: rawData.count,
		next: rawData.next,
		previous: rawData.previous,
		results: rawData.results.map((screenshot) => ({
			id: screenshot.id,
			image: screenshot.image,
			hidden: screenshot.hidden,
			width: screenshot.width,
			height: screenshot.height,
		})),
	}
}
