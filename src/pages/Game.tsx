import { useParams } from "react-router"
import { games } from "../data/game"

export default function Game() {
	const { id } = useParams()

	const data = {
		count: 2,
		next: 3,
		previous: 1,
		results: games,
	}

	const game = data.results.find((data) => data.id === Number(id))

	return (
		<div className="bg-surface rounded-md p-4">
		</div>
	)
}
