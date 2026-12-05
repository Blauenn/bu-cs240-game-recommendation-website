import { useState } from "react"
import type { GameDetails } from "../../features/games/types"

type Props = {
	detailData: GameDetails
	truncateLength: number
}

export default function GameAbout({ detailData, truncateLength }: Props) {
	const [expanded, setExpanded] = useState<boolean>(false)

	const description = detailData.description_raw
	const isLong = description.length > truncateLength

	const displayedDescription = expanded
		? description
		: description.slice(0, truncateLength) + (isLong ? "..." : "")

	return (
		<p>
			{displayedDescription}

			{isLong && (
				<span
					onClick={() => setExpanded((prev) => !prev)}
					className="ml-2 font-bold hover:underline cursor-pointer"
				>
					{expanded ? "See less" : "See more"}
				</span>
			)}
		</p>
	)
}
