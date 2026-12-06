import Badge from "../UI/Badge";
import type { GameGenre } from "../../features/games/types";

type Props = {
	genres: GameGenre[]
}

export default function GameGenres({ genres }: Props) {
	return (
		<div className="flex flex-wrap gap-2">
			{genres.map((genre) => (
				<Badge label={genre.name} />
			))}
		</div>
	)
}
