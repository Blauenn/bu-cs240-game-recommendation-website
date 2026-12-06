import { Link } from "react-router"
import type { Game } from "../../features/games/types"
import Badge from "../UI/Badge"
import { StarIcon } from "@phosphor-icons/react"
import { useCollectionsStore } from "../../stores/collections"

type Props = {
	game: Game
}

export default function GameCard({ game }: Props) {
	const { favorites, toggleFavorite } = useCollectionsStore()
	const isFavorite = favorites.includes(game.slug)

	return (
		<Link to={`/game/${game.slug}`}>
			<div key={game.slug} className="bg-surface hover:scale-102 rounded-md overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer">
				<img
					src={game.background_image ?? ""}
					alt={`image-${game.id}`}
				/>

				<div className="p-6">
					<div className="flex items-start justify-between gap-6 mb-2">
						<h1 className="text-2xl font-black wrap-break-words mb-4">
							{game.name.toUpperCase()}
						</h1>

						{/* Favorite button */}
						<button
							onClick={(event) => {
								event.preventDefault()
								event.stopPropagation()

								toggleFavorite(game.slug)
							}}
							className={`${!isFavorite
								? "bg-foreground hover:bg-foreground/25"
								: "bg-primary hover:bg-primary/25"}
							    size-8 shrink-0 rounded-full border border-transparent hover:border-surface flex items-center justify-center transition-all duration-200 cursor-pointer`}>
							{!isFavorite
								? (
									<StarIcon size={18} weight="duotone" className="text-primary" />
								) : (
									<StarIcon size={18} weight="fill" className="text-foreground" />
								)}
						</button>
					</div>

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
