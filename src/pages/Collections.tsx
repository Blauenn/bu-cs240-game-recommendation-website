import { useCollectionsStore } from "../stores/collections"

export default function Collections() {
	const { favorites } = useCollectionsStore()

	return (
		<div>
			<h1 className="text-2xl font-bold mb-8">Collections</h1>

			<div className="">
				<h1 className="text-2xl font-bold mb-4">Favorite games</h1>
				{favorites.map((favorite) => (
					<h1>{favorite}</h1>
				))}
			</div>
		</div>
	)
}
