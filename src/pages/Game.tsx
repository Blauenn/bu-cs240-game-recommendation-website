import { Link, useParams } from "react-router"
import { games } from "../data/game"
import { StarIcon } from "@phosphor-icons/react"
import { useGames } from "../features/games/hooks/useGames"
import Badge from "../componenets/UI/Badge"
import { useGameDetails } from "../features/games/hooks/useGameDetails"

export default function Game() {
	const { id } = useParams()

	const {
		data: gamesData,
		isPending: isGamesPending,
		isError: isGamesError,
	} = useGames()

	const {
		data: detailData,
		isPending: isDetailPending,
		isError: isDetailError,
	} = useGameDetails(id!)

	if (isGamesPending || isDetailPending) {
		return <div>Loading...</div>
	}

	if (isGamesError || isDetailError || !gamesData || !detailData) {
		return <div>Failed to load game.</div>
	}

	const game = gamesData.results.find(
		(game) => game.id === Number(id)
	)

	if (!game) {
		return (
			<div className="flex flex-col items-center justify-center gap-6 mt-16">
				<h1 className="text-2xl">Game not found</h1>
				<Link to="/games" className="text-lg font-bold bg-foreground hover:bg-foreground/50 text-surface p-4 rounded-md cursor-pointer transition-all duration-200">
					Return to games
				</Link>
			</div>
		)
	}

	return (
		<div className="">
			{/* Title */}
			<h1 className="text-4xl md:text-6xl font-black tracking-wider wrap-break-word mb-6">
				{game.name.toUpperCase()}
			</h1>

			{/* Genres */}
			<div className="mb-8">
				<div className="flex flex-wrap gap-4">
					{game.genres.map((genre) => (
						<Badge key={genre.id} label={genre.name} />
					))}
				</div>
			</div>

			{/* Ratings */}
			<div className="flex flex-wrap gap-8 mb-4">
				<div className="flex items-center gap-4 mb-8">
					<StarIcon size={22} weight="fill" className="text-yellow-400" />
					<p className="text-lg font-bold">{game.rating}<span className="opacity-50 ml-2">({game.ratings_count})</span></p>
				</div>
				{game.metacritic && (
					<div className="flex items-center gap-4 mb-8">
						<h1 className="text-xl font-bold -rotate-35 -translate-y-0.5 text-yellow-400">m</h1>
						<p className="text-lg font-bold">{game.metacritic}</p>
					</div>
				)}
			</div>


			{/* Image */}
			<div className="mb-8">
				{game.background_image ? (
					<div className="w-full bg-surface rounded-md overflow-hidden">
						<img
							src={game.background_image}
							alt={`image-${game.id}`}
							className="object-contain"
						/>
					</div>
				) : (
					<div className="w-full aspect-video bg-surface rounded-md flex justify-center items-center">
						<h1 className="text-xl font-bold opacity-50">NO IMAGE</h1>
					</div>
				)}
			</div>

			{/* About */}
			<div>
				<h2 className="text-2xl font-bold mb-3">ABOUT</h2>
				<p>
					{detailData.description_raw}
				</p>
			</div>
		</div>
	)
}
