export type Game = {
	id: number
	name: string
	slug: string
	released: string | null
	background_image: string | null
	rating: number
	ratings: {
		id: number
		title: string
		count: number
		percent: number
	}[]

	ratings_count: number
	metacritic: number | null

	platforms: {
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
	}[]

	genres: {
		id: number
		name: string
		slug: string
		image_background: string | null
	}[]

	stores: {
		id: number
		store: {
			id: number
			name: string
			slug: string
			domain: string
			image_background: string | null
		}
	}[]

	tags: {
		id: number
		name: string
		slug: string
		image_background: string | null
	}[]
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
