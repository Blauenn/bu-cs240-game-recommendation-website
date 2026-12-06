import BadgeSkeleton from "../UI/BadgeSkeleton"

type Props = {
	className?: string
	compact?: boolean
}

export default function GameCardSkeleton({ className, compact }: Props) {
	const randomHeight = Math.floor(Math.random() * 13) + 12
	const randomWidth = Math.floor(Math.random() * 14) + 13

	return (
		<div
			className={`bg-surface rounded-md overflow-hidden ${className}`}
			style={{ width: compact ? "12rem" : "" }}
		>
			{/* Image placeholder */}
			<div
				className="bg-foreground/20 animate-pulse"
				style={{ height: compact ? "10rem" : `${randomHeight}rem` }}
			/>

			<div className="p-6">
				{/* Title placeholder */}
				<div
					className="h-7 bg-foreground/20 rounded-md animate-pulse mb-4"
					style={{ width: `${randomWidth - 8}rem` }}
				/>

				{/* Genre placeholders */}
				{!compact && (
					<div className="flex flex-wrap gap-2">
						<BadgeSkeleton />
						<BadgeSkeleton />
						<BadgeSkeleton />
					</div>
				)}
			</div>
		</div>
	)
}
