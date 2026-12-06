import type { GameStore } from "../../features/games/types"
import Badge from "../UI/Badge"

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
				>
					<Badge label={store.store.name} clickable />
				</a>
			))}
		</div>
	)
}
