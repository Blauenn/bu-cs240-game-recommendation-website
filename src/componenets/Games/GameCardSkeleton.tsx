import BadgeSkeleton from "../UI/BadgeSkeleton"

export default function GameCardSkeleton() {
	const randomHeight = Math.floor(Math.random() * 13) + 12
	const randomWidth = Math.floor(Math.random() * 17) + 16

	return (
		<div className="bg-surface rounded-md overflow-hidden">
			{/* Image placeholder */}
			<div
				className="bg-foreground/20 animate-pulse"
				style={{ height: `${randomHeight}rem` }}
			/>

			<div className="p-6">
				{/* Title placeholder */}
				<div
					className="h-7 bg-foreground/20 rounded-md animate-pulse mb-4"
					style={{ width: `${randomWidth - 8}rem` }}
				/>

				{/* Genre placeholders */}
				<div className="flex flex-wrap gap-2">
					<BadgeSkeleton />
					<BadgeSkeleton />
					<BadgeSkeleton />
				</div>
			</div>
		</div>
	)
}
