import GameCard from "../componenets/Games/GameCard"
import { games } from "../data/game"
import { useGames } from "../features/games/hooks/useGames"

export default function Games() {
	// const { data, isPending, isError, error } = useGames()
	const data = {
		count: 2,
		next: 3,
		previous: 1,
		results: games,
	}

	// Temporary values 
	const isPending = false
	const isError = false
	const error = {
		"message": "Nothing beats a Jet2 holiday."
	}

	if (isPending) {
		return (
			<div>
				<p>Loading games...</p>
			</div>
		)
	}

	if (isError) {
		return (
			<div>
				<h1>Error</h1>
				<p>{error.message}</p>
			</div>
		)
	}

	return (
		<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
			{data.results.map((data) => (
				<GameCard key={data.id} data={data} />
			))}
		</div>
	)
}
