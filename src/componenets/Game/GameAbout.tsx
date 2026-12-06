import { useState } from "react"

type Props = {
	description_raw: string
	truncateLength: number
}

export default function GameAbout({ description_raw, truncateLength }: Props) {
	const [expanded, setExpanded] = useState<boolean>(false)

	const description = description_raw
	const isLong = description.length > truncateLength

	const displayedDescription = expanded
		? description
		: description.slice(0, truncateLength) + (isLong ? "..." : "")

	return (
		<p>
			{displayedDescription}

			{isLong && (
				<button
					onClick={() => setExpanded((prev) => !prev)}
					className="text-xs ml-2 bg-surface rounded-md px-2 py-1 hover:bg-surface/50 transition-all duration-200 cursor-pointer"
				>
					{expanded ? "See less" : "See more"}
				</button>
			)}
		</p>
	)
}
