import { StarIcon } from "@phosphor-icons/react";
import { ratingBackgroundColors, ratingTextColors } from "../../constants/colors";
import type { GameRating } from "../../features/games/types";

type Props = {
	rating: number
	ratings_count: number
	sortedRatings: GameRating[] | undefined
}

export default function GameRatings({ rating, ratings_count, sortedRatings }: Props) {
	// Default to 0 on all when sortedRating is undefined 
	const ratings = sortedRatings ?? [
		{ id: 5, percent: 0 },
		{ id: 4, percent: 0 },
		{ id: 3, percent: 0 },
		{ id: 2, percent: 0 },
		{ id: 1, percent: 0 },
	]

	return (
		<div className="bg-surface rounded-md p-4">
			{/* Overall rating */}
			<div className="flex items-center justify-between mb-4">
				<div>
					<div className="flex items-center gap-2">
						<StarIcon size={24} weight="fill" className="text-yellow-400" />
						<p className="text-2xl font-bold">
							{rating.toFixed(2)}
							<span className="text-sm text-foreground/50 ml-1">/ 5</span>
						</p>
					</div>

					<p className="text-sm text-foreground/50 mt-1">
						Based on {ratings_count.toLocaleString()} ratings
					</p>
				</div>
			</div>

			<div className="border-t border-foreground/10 my-4" />

			{/* Rating distribution */}
			<div className="flex flex-col gap-2 pr-2">
				{ratings.map((rating) => (
					<div key={rating.id} className="flex items-center gap-3">

						{/* Star rating */}
						<div className="flex items-center gap-1 w-8 shrink-0">
							<p className="w-3 font-bold">{rating.id}</p>
							<StarIcon
								size={14}
								weight="fill"
								className={ratingTextColors[rating.id]}
							/>
						</div>

						{/* Progress bar */}
						<div className="flex-1 h-3 bg-background rounded-full overflow-hidden">
							<div
								style={{ width: `${rating.percent}%` }}
								className={`h-full rounded-full ${ratingBackgroundColors[rating.id]}`}
							/>
						</div>

						{/* Percentage */}
						<p className="text-sm text-foreground/50 w-14 text-right tabular-nums">
							{rating.percent}%
						</p>

					</div>
				))}
			</div>
		</div>
	)
}
