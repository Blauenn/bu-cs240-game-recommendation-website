import type { GameTag } from "../../features/games/types"
import Badge from "../UI/Badge"

type Props = {
	tags: GameTag[]
}

export default function GameTags({ tags }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{tags.map((tag) => (
				<Badge key={tag.id} label={tag.name} />
			))}
		</div>
	)
}
