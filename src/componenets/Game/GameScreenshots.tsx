import type { GameScreenshotsResponse } from "../../features/games/types"

type Props = {
	screenshotsData: GameScreenshotsResponse
}

export default function GameScreenshots({ screenshotsData }: Props) {
	return (
		screenshotsData?.results.map((screenshot) => (
			<img
				key={screenshot.id}
				src={screenshot.image}
				alt={`Screenshot ${screenshot.id}`}
				className="w-full shrink-0 rounded-md"
			/>
		))
	)
}
