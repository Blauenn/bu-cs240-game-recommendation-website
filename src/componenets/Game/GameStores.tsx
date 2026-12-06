import type { GameStore } from "../../features/games/types"

type Props = {
	stores: GameStore[]
}

export default function GameStores({ stores }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{stores.map((store) => (
				<a
					href={`https://${store.store.domain}`}
					target="_blank"
					rel="noopener noreferrer"
					key={store.id}
					className="bg-surface hover:bg-surface/50 rounded-md px-4 py-2 transition-all duration-200 cursor-pointer"
				>
					<h1 className="text-md">{store.store.name}</h1>
				</a>
			))}
		</div>
	)
}
