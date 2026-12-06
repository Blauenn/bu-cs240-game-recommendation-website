import { useCollectionsStore } from "../stores/collections"
import { getGameDetails } from "../features/games/api/getGameDetails"
import GameCard from "../componenets/Games/GameCard"
import GameCardSkeleton from "../componenets/Games/GameCardSkeleton"
import { useQueries } from "@tanstack/react-query"
import Breadcrumbs from "../componenets/UI/Breadcrumbs"
import usePageTitle from "../hooks/usePageTitle"

export default function Collections() {
	usePageTitle("Collections")

	const favorites = useCollectionsStore((state) => state.favorites)
	const wishlists = useCollectionsStore((state) => state.wishlists)

	// Fetch favorite games
	const favoriteQueries = useQueries({
		queries: favorites.map((slug) => ({
			queryKey: ["games", "details", slug],
			queryFn: () => getGameDetails(slug),
			staleTime: 5 * 60 * 1000,
		})),
	})

	// Fetch wishlist games
	const wishlistQueries = useQueries({
		queries: wishlists.map((slug) => ({
			queryKey: ["games", "details", slug],
			queryFn: () => getGameDetails(slug),
			staleTime: 5 * 60 * 1000,
		})),
	})

	// Extract successfully fetched game objects
	const favoriteGames = favoriteQueries.flatMap((query) =>
		query.data ? [query.data] : []
	)

	const wishlistGames = wishlistQueries.flatMap((query) =>
		query.data ? [query.data] : []
	)

	// Loading states
	const isFavoritesLoading = favoriteQueries.some((query) => query.isPending)
	const isWishlistLoading = wishlistQueries.some((query) => query.isPending)

	// Error states
	const favoritesError = favoriteQueries.find((query) => query.isError)?.error
	const wishlistError = wishlistQueries.find((query) => query.isError)?.error

	return (
		<div>
			<div className="mb-8">
				<Breadcrumbs
					items={[
						{ label: "Home", href: "/" },
						{ label: "Collections", href: `collections` },
					]}
				/>
			</div>

			{/* Favorites */}
			<div className="mb-6">
				<h1 className="text-2xl font-bold mb-4">Favorites</h1>

				<div className="flex flex-row items-stretch gap-2 overflow-x-auto snap-x snap-mandatory">
					{isFavoritesLoading ? (
						<>
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
						</>
					) : favoritesError ? (
						<p>{favoritesError.message}</p>
					) : favorites.length > 0 ? (
						favoriteGames.map((game) => (
							<GameCard key={game.slug} game={game} noBadge />
						))
					) : (
						<p className="text-lg opacity-50">No favorite games</p>
					)}
				</div>
			</div>

			{/* Wishlist */}
			<div>
				<h1 className="text-2xl font-bold mb-4">Wishlist</h1>

				<div className="flex flex-row items-stretch gap-2 overflow-x-auto snap-x snap-mandatory">
					{isWishlistLoading ? (
						<>
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
							<GameCardSkeleton compact className="w-[90%] shrink-0 snap-center" />
						</>
					) : wishlistError ? (
						<p>{wishlistError.message}</p>
					) : wishlists.length > 0 ? (
						wishlistGames.map((game) => (
							<GameCard key={game.slug} game={game} wishlistButton noBadge />
						))
					) : (
						<p className="text-lg opacity-50">No wishlisted games</p>
					)}
				</div>
			</div>
		</div>
	)
}

