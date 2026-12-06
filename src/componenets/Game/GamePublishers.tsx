import { Link } from "react-router"
import type { RawgCompany } from "../../features/games/rawg.types"
import Badge from "../UI/Badge"

type Props = {
	publishers: RawgCompany[]
}
export default function GamePublishers({ publishers }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{publishers.map((publisher) => (
				<Link
					key={publisher.id}
					to={`/games?publisher=${publisher.id}`}
				>
					<Badge label={publisher.name} clickable />
				</Link>
			))}
		</div>)
}
