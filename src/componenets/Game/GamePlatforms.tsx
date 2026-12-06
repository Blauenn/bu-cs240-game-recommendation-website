import type { GamePlatform } from "../../features/games/types"
import Badge from "../UI/Badge"

type Props = {
	platforms: GamePlatform[]
}

export default function GamePlatforms({ platforms }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{platforms.map((platform) => (
				<Badge key={platform.platform.id} label={platform.platform.name} />
			))}
		</div>
	)
}
