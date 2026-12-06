import type { RawgCompany } from "./rawg.types"

export type GameFilters = {
	developers?: string
	publishers?: string
	tags?: string
	platforms?: string
}

export type Game = {
	id: number
	name: string
	slug: string
	released: string | null
	background_image: string | null
	rating: number
	ratings: GameRating[]

	ratings_count: number
	metacritic: number | null

	platforms: GamePlatform[]

	genres: GameGenre[]

	stores: GameStore[]

	tags: GameTag[]

	developers: RawgCompany[]
	publishers: RawgCompany[]

	website: string
}

export type GameRating = {
	id: number
	title: string
	count: number
	percent: number
}

export type GameGenre = {
	id: number
	name: string
	slug: string
	image_background: string | null
}

export type GamePlatform = {
	platform: {
		id: number
		name: string
		slug: string
		image_background: string | null
	}
	released_at: string | null
	requirements_en: {
		minimum: string
		recommended: string
	} | null
}

export type GameStore = {
	id: number
	store: {
		id: number
		name: string
		slug: string
		domain: string
		image_background: string | null
	}
}

export type GameTag = {
	id: number
	name: string
	slug: string
	image_background: string | null
}

export type GameDetails = Game & {
	description: string
	description_raw: string
}

export type GamesResponse = {
	count: number
	next: string | null
	previous: string | null
	results: Game[]
}

export type GameScreenshot = {
	id: number
	image: string
	hidden: boolean
	width?: number
	height?: number
}

export type GameScreenshotsResponse = {
	count: number
	next: string | null
	previous: string | null
	results: GameScreenshot[]
}
