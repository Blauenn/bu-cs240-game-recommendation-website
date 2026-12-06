import { Link } from "react-router"
import type { RawgCompany } from "../../features/games/rawg.types"
import Badge from "../UI/Badge"

type Props = {
	developers: RawgCompany[]
}
export default function GameDevelopers({ developers }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{developers.map((developer) => (
				<Link
					key={developer.id}
					to={`/games?developer=${developer.id}`}
				>
					<Badge label={developer.name} clickable />
				</Link>
			))}
		</div>
	)
}
