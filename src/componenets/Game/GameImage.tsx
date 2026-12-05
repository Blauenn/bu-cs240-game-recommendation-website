import type { GameDetails } from "../../features/games/types"

type Props = {
	detailData: GameDetails
}

export default function GameImage({ detailData }: Props) {
	return (
		<>
			{detailData.background_image ? (
				<div className="w-full bg-surface rounded-md overflow-hidden">
					<img
						src={detailData.background_image}
						alt={`image-${detailData.id}`}
						className="w-full object-contain"
					/>
				</div>
			) : (
				<div className="w-full aspect-video bg-surface rounded-md flex justify-center items-center">
					<h1 className="text-xl font-bold opacity-50">NO IMAGE</h1>
				</div>
			)}
		</>
	)
}
