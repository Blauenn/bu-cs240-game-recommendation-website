import { Link, useParams, useSearchParams } from "react-router"
import { StarIcon } from "@phosphor-icons/react"
import { useGames } from "../features/games/hooks/useGames"
import Badge from "../componenets/UI/Badge"
import { useGameDetails } from "../features/games/hooks/useGameDetails"
import { ratingBackgroundColors, ratingTextColors } from "../constants/colors"
import GameImage from "../componenets/Game/GameImage"
import GameAbout from "../componenets/Game/GameAbout"
import { useGameScreenshots } from "../features/games/hooks/useGameScreenshots"
import GameScreenshots from "../componenets/Game/GameScreenshots"
import Breadcrumbs from "../componenets/UI/Breadcrumbs"

export default function Game() {
	const { id } = useParams()

	const [searchParams] = useSearchParams()
	const page = Math.max(
		1,
		Number(searchParams.get("page")) || 1
	)

	const {
		data: gamesData,
		isPending: isGamesPending,
		isError: isGamesError,
	} = useGames()

	const {
		data: screenshotsData,
	} = useGameScreenshots(id)

	const game = gamesData?.results.find(
		(game) => game.id === Number(id)
	)

	const {
		data: detailData,
		isPending: isDetailPending,
		isError: isDetailError,
	} = useGameDetails(id!, !game)

	if (isGamesPending) {
		return <div>Loading...</div>
	}

	if (isGamesError || !gamesData) {
		return <div>Failed to load games.</div>
	}

	if (!game && isDetailPending) {
		return <div>Loading...</div>
	}

	if (!game && (isDetailError || !detailData)) {
		return <div>Game not found.</div>
	}

	const sortedRatings = detailData?.ratings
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

	return (
		<>
			<div className="mb-8">
				<Breadcrumbs
					items={[
						{ label: "Home", href: "/" },
						{ label: "Games", href: `/games?page=${page}` },
						{ label: detailData.name },
					]}
				/>
			</div>

			<div className="md:flex gap-12">
				<div className="basis-2/5">
					{/* Title */}
					<h1 className="text-4xl md:text-5xl font-black tracking-wider wrap-break-word mb-6">
						{detailData.name.toUpperCase()}
					</h1>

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
							<GameImage detailData={detailData} />
						</div>

						{screenshotsData && (
							<div className="grid grid-cols-2 gap-2">
								<GameScreenshots screenshotsData={screenshotsData} />
							</div>
						)}
					</div>

					{/* Ratings */}
					<div className="flex items-center justify-start flex-wrap gap-8 bg-surface rounded-md p-3 mb-4">
						<div className="flex items-center gap-4">
							<StarIcon size={22} weight="fill" className="text-yellow-400" />
							<p className="text-lg font-bold">
								{detailData.rating}
								<span className="opacity-50 ml-2">({detailData.ratings_count})</span>
							</p>
						</div>
					</div>

					{/* Ratings by numbers */}
					<div className="flex flex-col gap-6 mb-8">
						<div className="flex flex-wrap gap-4">
							<div className="flex w-full h-8 rounded-md overflow-hidden">
								{sortedRatings?.map((rating) => (
									<div
										key={rating.id}
										style={{ width: `${rating.percent}%` }}
										title={`${rating.title}: ${rating.percent}%`}
										className={`h-full ${ratingBackgroundColors[rating.id]} flex items-center justify-start gap-2 px-4 py-2`}
									>
										<div className="hidden sm:flex items-center gap-1">
											<p className="font-bold">{rating.id}</p>
											<StarIcon size={12} weight="fill" />
										</div>
										<p className="">{rating.count}</p>
									</div>
								))}
							</div>
						</div>

						{/* Ratings list */}
						<div className="sm:hidden flex flex-col gap-2">
							{sortedRatings?.map((rating) => (
								<div
									key={rating.id}
									className="flex gap-4 items-center"
								>
									<div className="flex gap-1 items-center">
										<p className="w-4 text-lg font-bold">{rating.id}</p>
										<StarIcon size={20} weight="fill" className={ratingTextColors[rating.id]} />
									</div>
									<p className="text-lg">{rating.count} ratings</p>
								</div>
							))}
						</div>
					</div>

					{/* About: desktop */}
					<div className="hidden md:block">
						<h2 className="text-2xl font-bold mb-3">ABOUT</h2>
						<GameAbout detailData={detailData} truncateLength={400} />
					</div>
				</div>

				<div className="basis-3/5">
					{/* Image: desktop */}
					<div className="hidden md:block mb-8">
						<div className="mb-2">
							<GameImage detailData={detailData} />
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
						<GameAbout detailData={detailData} truncateLength={150} />
					</div>

					<div className="">
						<h1 className="text-2xl font-bold mb-4">Where to buy</h1>
						<div className="flex flex-wrap gap-2">
							{detailData.stores.map((store) => (
								<a
									href={`https://${store.store.domain}`}
									target="_blank"
									rel="noopener noreferrer"
									key={store.id}
									className="bg-surface hover:bg-surface/50 rounded-md px-4 py-3 transition-all duration-200"
								>
									<h1 className="text-md">{store.store.name.toUpperCase()}</h1>
								</a>
							))}
						</div>
					</div>
				</div>
			</div>
		</>
	)
}
