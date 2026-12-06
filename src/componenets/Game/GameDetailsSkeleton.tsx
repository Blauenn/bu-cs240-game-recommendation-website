import { useState } from "react"
import { StarIcon, ShootingStarIcon } from "@phosphor-icons/react"
import Breadcrumbs from "../UI/Breadcrumbs"
import BadgeSkeleton from "../UI/BadgeSkeleton"

function randomCount(min: number, max: number) {
	return Math.floor(Math.random() * (max - min + 1)) + min
}

function SkeletonLine({ width = "w-full", height = "h-4" }: {
	width?: string
	height?: string
}) {
	return (
		<div className={`${width} ${height} bg-foreground/20 rounded-md animate-pulse`} />
	)
}

function SkeletonImage({ className = "" }: { className?: string }) {
	return (
		<div className={`aspect-video w-full bg-foreground/20 rounded-md animate-pulse ${className}`} />
	)
}

function SkeletonBadges({ count }: { count: number }) {
	return (
		<div className="flex flex-wrap gap-2">
			{Array.from({ length: count }).map((_, index) => (
				<BadgeSkeleton key={index} />
			))}
		</div>
	)
}

function GameStoresSkeleton({ count }: { count: number }) {
	return (
		<div className="flex flex-wrap gap-2">
			{Array.from({ length: count }).map((_, index) => {
				const randomWidth = Math.floor(Math.random() * 3) + 5

				return (
					<div
						key={index}
						className="bg-surface rounded-md px-4 py-2"
					>
						<div
							className="h-6 bg-foreground/20 rounded-md animate-pulse"
							style={{ width: `${randomWidth}rem` }}
						/>
					</div>
				)
			})}
		</div>
	)
}

function GameRatingsSkeleton() {
	return (
		<div className="bg-surface rounded-md p-4">
			{/* Overall rating */}
			<div className="mb-4">
				<div className="flex items-center gap-2">
					<div className="size-6 rounded-full bg-foreground/20 animate-pulse" />
					<SkeletonLine width="w-20" height="h-8" />
				</div>

				<div className="mt-2">
					<SkeletonLine width="w-40" height="h-3" />
				</div>
			</div>

			<div className="border-t border-foreground/10 my-4" />

			{/* Rating distribution */}
			<div className="flex flex-col gap-3">
				{Array.from({ length: 5 }).map((_, index) => (
					<div key={index} className="flex items-center gap-3">
						<SkeletonLine width="w-8" height="h-4" />

						<div className="flex-1 h-3 bg-background rounded-full overflow-hidden">
							<div
								className="h-full bg-foreground/20 rounded-full animate-pulse"
								style={{ width: `${randomCount(5, 90)}%` }}
							/>
						</div>

						<SkeletonLine width="w-10" height="h-4" />
					</div>
				))}
			</div>
		</div>
	)
}

function GameAboutSkeleton() {
	return (
		<div className="flex flex-col gap-3">
			<SkeletonLine width="w-32" height="h-7" />

			<div className="flex flex-col gap-2">
				<SkeletonLine />
				<SkeletonLine />
				<SkeletonLine />
				<SkeletonLine width="w-4/5" />
				<SkeletonLine width="w-3/5" />
			</div>
		</div>
	)
}

function GameInfoSkeleton() {
	const [developerCount] = useState(() => randomCount(1, 3))
	const [publisherCount] = useState(() => randomCount(1, 3))
	const [tagCount] = useState(() => randomCount(3, 8))
	const [storeCount] = useState(() => randomCount(2, 5))

	return (
		<div className="flex flex-col gap-6 mb-8">

			{/* Developers */}
			<div className="flex flex-col gap-3">
				<SkeletonLine width="w-32" height="h-6" />
				<SkeletonBadges count={developerCount} />
			</div>

			{/* Publishers */}
			<div className="flex flex-col gap-3">
				<SkeletonLine width="w-32" height="h-6" />
				<SkeletonBadges count={publisherCount} />
			</div>

			{/* Tags */}
			<div className="flex flex-col gap-3">
				<SkeletonLine width="w-16" height="h-6" />
				<SkeletonBadges count={tagCount} />
			</div>

			{/* Stores */}
			<div className="flex flex-col gap-3">
				<SkeletonLine width="w-24" height="h-6" />
				<GameStoresSkeleton count={storeCount} />
			</div>
		</div>
	)
}

export default function GameDetailsSkeleton() {
	const [genreCount] = useState(() => randomCount(2, 5))

	return (
		<>
			{/* Breadcrumbs */}
			<div className="mb-8">
				<Breadcrumbs
					items={[
						{ label: "Home", href: "/" },
						{ label: "Games", href: "/games" },
						{ label: "Loading..." },
					]}
				/>
			</div>

			<div className="md:flex gap-12">

				{/* Left column */}
				<div className="basis-2/5">

					{/* Release date */}
					<div className="mb-3">
						<SkeletonLine width="w-32" height="h-4" />
					</div>

					{/* Title */}
					<div className="mb-6">
						<SkeletonLine width="w-4/5" height="h-12" />
					</div>

					{/* Genres */}
					<div className="mb-8">
						<SkeletonBadges count={genreCount} />
					</div>

					{/* Image: mobile */}
					<div className="md:hidden mb-6">
						<div className="mb-2">
							<SkeletonImage />
						</div>

						<div className="grid grid-cols-2 gap-2">
							<SkeletonImage />
							<SkeletonImage />
							<SkeletonImage />
							<SkeletonImage />
						</div>
					</div>

					{/* Collections */}
					<div className="grid grid-cols-2 gap-4 mb-4">
						<div className="bg-surface rounded-md p-4 flex items-center justify-center gap-3">
							<StarIcon size={26} weight="duotone" className="opacity-30" />
							<SkeletonLine width="w-20" />
						</div>

						<div className="bg-surface rounded-md p-4 flex items-center justify-center gap-3">
							<ShootingStarIcon size={26} weight="duotone" className="opacity-30" />
							<SkeletonLine width="w-20" />
						</div>
					</div>

					{/* Ratings */}
					<div className="mb-8">
						<GameRatingsSkeleton />
					</div>

					{/* About: desktop */}
					<div className="hidden md:block mb-8">
						<GameAboutSkeleton />
					</div>

					{/* Game information: desktop */}
					<div className="hidden md:block">
						<GameInfoSkeleton />
					</div>
				</div>

				{/* Right column */}
				<div className="basis-3/5">

					{/* Image: desktop */}
					<div className="hidden md:block mb-8">
						<div className="mb-2">
							<SkeletonImage />
						</div>

						<div className="grid grid-cols-2 gap-2">
							<SkeletonImage />
							<SkeletonImage />
						</div>
					</div>

					{/* About: mobile */}
					<div className="md:hidden mb-8">
						<GameAboutSkeleton />
					</div>

					{/* Game information: mobile */}
					<div className="md:hidden">
						<GameInfoSkeleton />
					</div>
				</div>
			</div>
		</>
	)
}

