import { Link, useLocation } from "react-router"
import type { Game } from "../../features/games/types"
import Badge from "../UI/Badge"
import { ShootingStarIcon, StarIcon } from "@phosphor-icons/react"
import { useCollectionsStore } from "../../stores/collectionsStore"

type Props = {
	game: Game
	wishlistButton?: boolean
	noBadge?: boolean
}

export default function GameCard({ game, wishlistButton, noBadge }: Props) {
	const location = useLocation()

	const pageLabels: Record<string, string> = {
		"/": "Home",
		"/games": "Games",
		"/collections": "Collections",
	}

	const fromLabel = pageLabels[location.pathname] ?? "Games"

	const { favorites, toggleFavorite } = useCollectionsStore()
	const { wishlists, toggleWishlist } = useCollectionsStore()
	const isFavorite = favorites.includes(game.slug)
	const isWishlisted = wishlists.includes(game.slug)

	const isActive = wishlistButton ? isWishlisted : isFavorite

	const Icon = wishlistButton ? ShootingStarIcon : StarIcon

	const toggleCollection = wishlistButton
		? toggleWishlist
		: toggleFavorite

	const cardButtonStyles = "size-8 shrink-0 rounded-full border border-transparent hover:border-surface flex items-center justify-center transition-all duration-200 cursor-pointer"

	return (
		<Link
			to={`/game/${game.slug}`}
			state={{
				from: location.pathname + location.search,
				fromLabel,
			}}
		>
			<div key={game.slug} className="h-full bg-surface hover:scale-102 rounded-md overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer">
				<img
					src={game.background_image ?? ""}
					alt={`image-${game.id}`}
				/>

				<div className="px-6 pt-6 pb-2">
					<div className="flex items-start justify-between gap-6">
						<h1 className="text-2xl font-black wrap-break-words mb-4">
							{game.name.toUpperCase()}
						</h1>

						{/* Favorite or wishlist button */}
						<button
							onClick={(event) => {
								event.preventDefault()
								event.stopPropagation()

								toggleCollection(game.slug)
							}}
							className={`${isActive
								? (`${!wishlistButton
									? "bg-primary hover:bg-primary/25"
									: "bg-accent hover:bg-accent/25"
									}`
								)
								: "bg-foreground hover:bg-foreground/25"}
		${cardButtonStyles}`}
						>
							<Icon
								size={18}
								weight={isActive ? "fill" : "duotone"}
								className={isActive ? "text-foreground" : "text-primary"}
							/>
						</button>
					</div>

					{/* Genres */}
					{!noBadge && (
						<div className="flex flex-wrap gap-2 mt-2 pb-6">
							{game.genres.map((genre) => (
								<Badge key={genre.id} label={genre.name} />
							))}
						</div>
					)}
				</div>
			</div>
		</Link>
	)
}
