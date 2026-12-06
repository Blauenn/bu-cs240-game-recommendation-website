import type { RawgGame } from "../rawg.types"
import type { Game } from "../types"

export function mapGame(game: RawgGame): Game {
	return {
		id: game.id,
		name: game.name,
		slug: game.slug,
		released: game.released,
		background_image: game.background_image,
		rating: game.rating,
		ratings_count: game.ratings_count,
		metacritic: game.metacritic,
		platforms: game.platforms,
		ratings: game.ratings,
		genres: game.genres,
		stores: game.stores,
		tags: game.tags,
		developers: game.developers,
		publishers: game.publishers,
		website: game.website,
	}
}
