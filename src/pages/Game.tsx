import { Link, useLocation, useParams } from "react-router"
import { useGames } from "../features/games/hooks/useGames"
import Badge from "../componenets/UI/Badge"
import { useGameDetails } from "../features/games/hooks/useGameDetails"
import GameImage from "../componenets/Game/GameImage"
import GameAbout from "../componenets/Game/GameAbout"
import { useGameScreenshots } from "../features/games/hooks/useGameScreenshots"
import GameScreenshots from "../componenets/Game/GameScreenshots"
import Breadcrumbs from "../componenets/UI/Breadcrumbs"
import GameInfoSection1 from "../componenets/Game/GameInfoSection1"
import GameRatings from "../componenets/Game/GameRatings"
import type { GameRating } from "../features/games/types"
import { ShootingStarIcon, StarIcon } from "@phosphor-icons/react"
import GameDetailsSkeleton from "../componenets/Game/GameDetailsSkeleton"
import { useCollectionsStore } from "../stores/collectionsStore"
import usePageTitle from "../hooks/usePageTitle"

export default function Game() {
	const { slug } = useParams()

	const location = useLocation()
	const from = location.state?.from ?? "/games"
	const fromLabel = location.state?.fromLabel ?? "Games"

	const {
		data: gamesData,
		isPending: isGamesPending,
		isError: isGamesError,
	} = useGames()

	const {
		data: screenshotsData,
	} = useGameScreenshots(slug)

	const game = gamesData?.results.find(
		(game) => game.id === Number(slug)
	)

	const {
		data: detailData,
		isPending: isDetailPending,
		isError: isDetailError,
	} = useGameDetails(slug!, !game)

	const {
		favorites,
		wishlists,
		toggleFavorite,
		toggleWishlist,
	} = useCollectionsStore()

	usePageTitle(detailData?.name ?? "Loading...")

	if (isGamesPending) {
		return <GameDetailsSkeleton />
	}

	if (isGamesError || !gamesData) {
		return <div>Failed to load games.</div>
	}

	if (!game && isDetailPending) {
		return <GameDetailsSkeleton />
	}

	if (!game && (isDetailError || !detailData)) {
		return <div>Game not found.</div>
	}

	const sortedRatings: GameRating[] | undefined = detailData?.ratings
		.slice()
		.sort((a, b) => b.id - a.id)

	if (!detailData) {
		return (
			<div className="flex flex-col items-center justify-center gap-6 mt-16">
				<h1 className="text-2xl">Game not found</h1>
				<Link
					to="/games"
					className="text-lg font-bold bg-foreground hover:bg-foreground/50 text-surface p-4 rounded-md cursor-pointer transition-all duration-200"
				>
					Return to games
				</Link>
			</div>
		)
	}

	const isFavorite = favorites.includes(detailData.slug)
	const isWishlisted = wishlists.includes(detailData.slug)

	const breadcrumbItems = [
		{ label: "Home", href: "/" },
		...(from !== "/" ? [{ label: fromLabel, href: from }] : []),
		{ label: detailData.name },
	]

	return (
		<>
			<div className="mb-8">
				<Breadcrumbs items={breadcrumbItems} />
			</div>

			<div className="md:flex gap-12">
				<div className="basis-2/5">
					{/* Release date */}
					{detailData.released && (
						<p className="text-sm font-bold opacity-50 mb-2">
							{new Date(detailData.released).toLocaleDateString("en-GB", {
								day: "numeric",
								month: "long",
								year: "numeric",
							})}
						</p>
					)}

					{/* Title */}
					<div className="mb-6">
						<a
							href={detailData.website}
							target="_blank"
							rel="noreferrer"
							className="text-4xl md:text-5xl font-black tracking-wider leading-tight wrap-break-word border-b-4 border-transparent hover:border-foreground transition-all duration-200 cursor-pointer pb-px">
							{detailData.name.toUpperCase()}
						</a>
					</div>

					{/* Genres */}
					<div className="mb-8">
						<div className="flex flex-wrap gap-2">
							{detailData.genres.map((genre) => (
								<Badge key={genre.id} label={genre.name} />
							))}
						</div>
					</div>

					{/* Image: mobile */}
					<div className="md:hidden mb-6">
						<div className="mb-2">
							<GameImage game_id={detailData.id} background_image={detailData.background_image} />
						</div>

						{screenshotsData && (
							<div className="grid grid-cols-2 gap-2">
								<GameScreenshots screenshotsData={screenshotsData} />
							</div>
						)}
					</div>

					{/* Collections */}
					<div className="grid grid-cols-2 gap-2 mb-4">
						{/* Favorites */}
						<button
							onClick={() => toggleFavorite(detailData.slug)}
							className={`${!isFavorite
								? "bg-surface hover:bg-surface/50"
								: "bg-primary hover:bg-primary/50"}
							    rounded-md flex items-center justify-center gap-2 md:gap-3 p-4 transition-all duration-200 cursor-pointer`}>
							<StarIcon size={26} weight="duotone" />
							{!isFavorite
								? (
									<p>Favorite</p>
								) : (
									<p className="font-bold">Un-favorite</p>
								)}
						</button>

						{/* Wishlist */}
						<button
							onClick={() => toggleWishlist(detailData.slug)}
							className={`${!isWishlisted
								? "bg-surface hover:bg-surface/50"
								: "bg-accent hover:bg-accent/40"}
							    rounded-md flex items-center justify-center gap-2 md:gap-3 p-4 transition-all duration-200 cursor-pointer`}>
							<ShootingStarIcon size={26} weight="duotone" />
							{!isWishlisted
								? (
									<p>Wishlist</p>
								) : (
									<p className="font-bold">Un-wishlist</p>
								)}
						</button>
					</div>

					{/* Ratings */}
					<div className="mb-8">
						<GameRatings
							rating={detailData.rating}
							ratings_count={detailData.ratings_count}
							sortedRatings={sortedRatings}
						/>
					</div>

					{/* About: desktop */}
					<div className="hidden md:block mb-8">
						<h2 className="text-2xl font-bold mb-3">ABOUT</h2>
						<GameAbout description_raw={detailData.description_raw} truncateLength={400} />
					</div>

					<div className="hidden md:block">
						<GameInfoSection1 detailData={detailData} />
					</div>
				</div>

				<div className="basis-3/5">
					{/* Image: desktop */}
					<div className="hidden md:block mb-8">
						<div className="mb-2">
							<GameImage game_id={detailData.id} background_image={detailData.background_image} />
						</div>

						{screenshotsData && (
							<div className="grid grid-cols-2 gap-2">
								<GameScreenshots screenshotsData={screenshotsData} />
							</div>
						)}
					</div>

					{/* About: mobile */}
					<div className="md:hidden mb-8">
						<h2 className="text-2xl font-bold mb-3">ABOUT</h2>
						<GameAbout description_raw={detailData.description_raw} truncateLength={150} />
					</div>

					<div className="md:hidden">
						<GameInfoSection1 detailData={detailData} />
					</div>
				</div>
			</div>
		</>
	)
}
