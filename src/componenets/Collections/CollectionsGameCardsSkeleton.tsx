import GameCardSkeleton from "../Games/GameCardSkeleton"

export default function CollectionsGameCardsSkeleton() {
	const randomCount = Math.floor(Math.random() * 9) + 7

	return (
		<>
			{Array.from({ length: randomCount }).map((_, index) => (
				<GameCardSkeleton
					key={index}
					compact
					className="w-[90%] shrink-0 snap-center"
				/>
			))}
		</>
	)
}
