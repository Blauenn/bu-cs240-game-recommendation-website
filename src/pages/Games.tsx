import GameCard from "../componenets/Games/GameCard"
import GameCardSkeleton from "../componenets/Games/GameCardSkeleton"
import { games } from "../data/game"
import { useGames } from "../features/games/hooks/useGames"

export default function Games() {
	const { data, isPending, isError, error } = useGames(1, "indie")
	// const data = {
	// 	count: 2,
	// 	next: 3,
	// 	previous: 1,
	// 	results: games,
	// }
	//
	// // Temporary values 
	// const isPending = false
	// const isError = false
	// const error = {
	// 	"message": "Nothing beats a Jet2 holiday."
	// }

	if (isError) {
		return (
			<div>
				<h1>Error</h1>
				<p>{error.message}</p>
			</div>
		)
	}

	const randomLength = Math.floor(Math.random() * 9) + 8

	return (
		// Masonry layout
		<div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
			{!isPending ? (
				data.results.map((game) => (
					<div key={game.id} className="mb-4 break-inside-avoid">
						<GameCard game={game} />
					</div>
				))
			) : (
				Array.from({ length: randomLength }).map((_, index) => (
					<div key={index} className="mb-4 break-inside-avoid">
						<GameCardSkeleton />
					</div>
				))
			)}
		</div>
	)
}
