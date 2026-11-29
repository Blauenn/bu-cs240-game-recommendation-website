import { Link } from "react-router"
import type { Game } from "../../features/games/types"
import Badge from "../UI/Badge"

type Props = {
	game: Game
}

export default function GameCard({ game }: Props) {
	return (
		<Link to={`/game/${game.id}`}
		>
			<div key={game.id} className="bg-surface hover:scale-102 rounded-md overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer">
				<img
					src={game.background_image ?? ""}
					alt={`image-${game.id}`}
				/>

				<div className="p-6">
					<h1 className="text-2xl font-black wrap-break-words mb-4">
						{game.name}
					</h1>

					{/* Genres */}
					<div className="flex flex-wrap gap-2">
						{game.genres.map((genre) => (
							<Badge key={genre.id} label={genre.name} />
						))}
					</div>
				</div>
			</div>
		</Link>
	)
}
