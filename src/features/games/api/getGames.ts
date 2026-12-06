import type { RawgGamesResponse } from "../rawg.types"
import type { Game, GameFilters, GamesResponse } from "../types"

const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export async function getGames(
	page = 1,
	genre: string,
	filters: GameFilters = {},
): Promise<GamesResponse> {
	if (!API_KEY) {
		throw new Error("No RAWG API key given!")
	}

	const params = new URLSearchParams({
		key: API_KEY,
		page: String(page),
		page_size: "20",
		genres: genre
	})

	if (filters.developers) {
		params.set("developers", filters.developers)
	}

	if (filters.publishers) {
		params.set("publishers", filters.publishers)
	}

	if (filters.tags) {
		params.set("tags", filters.tags)
	}

	if (filters.platforms) {
		params.set("platforms", filters.platforms)
	}

	const response = await fetch(
		`https://api.rawg.io/api/games?${params.toString()}`
	)

	if (!response.ok) {
		throw new Error(`Failed to fetch games: ${response.status}`)
	}

	const rawData: RawgGamesResponse = await response.json()

	const games: Game[] = rawData.results.map((game) => ({
		id: game.id,
		name: game.name,
		slug: game.slug,
		released: game.released,
		background_image: game.background_image,
		rating: game.rating,
		ratings: game.ratings.map((rating) => ({
			id: rating.id,
			title: rating.title,
			count: rating.count,
			percent: rating.percent,
		})),
		ratings_count: game.ratings_count,
		metacritic: game.metacritic,
		platforms: game.platforms.map(({ platform, released_at, requirements_en }) => ({
			platform: {
				id: platform.id,
				name: platform.name,
				slug: platform.slug,
				image_background: platform.image_background,
			},
			released_at,
			requirements_en,
		})),
		genres: game.genres.map((genre) => ({
			id: genre.id,
			name: genre.name,
			slug: genre.slug,
			image_background: genre.image_background,
		})),

		stores: game.stores.map(({ id, store }) => ({
			id,
			store: {
				id: store.id,
				name: store.name,
				slug: store.slug,
				domain: store.domain,
				image_background: store.image_background,
			},
		})),

		tags: game.tags.map((tag) => ({
			id: tag.id,
			name: tag.name,
			slug: tag.slug,
			image_background: tag.image_background,
		})),

		developers: (game.developers ?? []).map((developer) => ({
			id: developer.id,
			name: developer.name,
			slug: developer.slug,
			games_count: developer.games_count,
			image_background: developer.image_background,
		})),

		publishers: (game.publishers ?? []).map((publisher) => ({
			id: publisher.id,
			name: publisher.name,
			slug: publisher.slug,
			games_count: publisher.games_count,
			image_background: publisher.image_background,
		})),

		website: game.website
	}))

	return {
		count: rawData.count,
		next: rawData.next,
		previous: rawData.previous,
		results: games,
	}
}

