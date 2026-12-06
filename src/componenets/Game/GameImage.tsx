type Props = {
	game_id: number
	background_image: string | null
}

export default function GameImage({ game_id, background_image }: Props) {
	return (
		<>
			{background_image ? (
				<div className="w-full bg-surface rounded-md overflow-hidden">
					<img
						src={background_image}
						alt={`image-${game_id}`}
						className="w-full object-contain bg-surface"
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
