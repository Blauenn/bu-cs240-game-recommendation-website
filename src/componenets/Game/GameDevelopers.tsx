import type { RawgCompany } from "../../features/games/rawg.types"
import Badge from "../UI/Badge"

type Props = {
	developers: RawgCompany[]
}
export default function GameDevelopers({ developers }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{developers.map((developer) => (
				<Badge
					key={developer.name}
					label={developer.name}
				/>
			))}
		</div>
	)
}
