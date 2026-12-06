import { Link } from "react-router"
import type { GamePlatform } from "../../features/games/types"
import Badge from "../UI/Badge"

type Props = {
	platforms: GamePlatform[]
}

export default function GamePlatforms({ platforms }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{platforms.map((platform) => (
				<Link
					key={platform.platform.id}
					to={`/games?platform=${platform.platform.id}`}
				>
					<Badge label={platform.platform.name} clickable />
				</Link>
			))}
		</div>
	)
}
