import { Link } from "react-router"
import { useGameDetails } from "../../features/games/hooks/useGameDetails"
import { StarIcon } from "@phosphor-icons/react"
import { useGameScreenshots } from "../../features/games/hooks/useGameScreenshots"
import CarouselGameSkeleton from "./CarouselGameSkeleton"

type Props = {
	slug: string
}

export default function CarouselGame({ slug }: Props) {
	const { data: game, isPending, isError } = useGameDetails(slug)

	const { data: screenshotsData } = useGameScreenshots(slug)

	if (isPending) {
		return (
			<CarouselGameSkeleton />
		)
	}

	if (isError || !game) {
		return null
	}

	return (
		<Link
			to={`/game/${game.slug}`}
			state={{
				from: "/",
				fromLabel: "Home",
			}}
			className="block md:flex gap-4 w-full h-full bg-surface rounded-md overflow-hidden"
		>
			<div className="md:flex">
				{/* Image */}
				<div className="md:basis-3/5 md:shrink-0">
					<img
						src={game.background_image ?? ""}
						alt={game.name}
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Text */}
				<div className="md:basis-2/5 p-4 md:p-6">
					<h1 className="text-2xl font-black mb-2">
						{game.name.toUpperCase()}
					</h1>

					<div className="flex items-center gap-3">
						<StarIcon size={16} weight="fill" className="text-yellow-400" />
						<p className="text-md opacity-50">
							{game.rating} <span>({game.ratings_count} ratings)</span>
						</p>
					</div>

					<div className="hidden md:grid grid-cols-2 gap-2 mt-4">
						{screenshotsData?.results
							.filter((screenshot) => !screenshot.hidden)
							.slice(0, 4)
							.map((screenshot) => (
								<img
									key={screenshot.id}
									src={screenshot.image}
									alt={`${game.name} screenshot`}
									className="w-full aspect-video object-cover rounded-md"
								/>
							))}
					</div>
				</div>
			</div>
		</Link>
	)
}
