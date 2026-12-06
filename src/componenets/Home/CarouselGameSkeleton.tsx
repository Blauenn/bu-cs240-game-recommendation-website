import { useState } from "react"

export default function CarouselGameSkeleton() {
	const [screenshotCount] = useState(
		() => Math.floor(Math.random() * 3) + 2,
	)

	return (
		<div className="h-full w-full bg-surface rounded-md overflow-hidden animate-pulse">
			<div className="md:flex h-full">
				{/* Image placeholder */}
				<div className="md:basis-1/2 md:shrink-0 bg-foreground/20 aspect-video md:aspect-auto" />

				{/* Text */}
				<div className="md:basis-1/2 p-4 md:p-6">
					{/* Game title */}
					<div className="h-7 w-3/4 bg-foreground/20 rounded-md mb-4" />

					{/* Rating */}
					<div className="flex items-center gap-3 mb-4">
						<div className="w-4 h-4 rounded-full bg-foreground/20" />
						<div className="h-4 w-1/3 bg-foreground/20 rounded-md" />
					</div>

					{/* Screenshots */}
					<div className="grid grid-cols-2 gap-2">
						{Array.from({ length: screenshotCount }).map((_, index) => (
							<div
								key={index}
								className="w-full aspect-video bg-foreground/20 rounded-md"
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
