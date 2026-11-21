import { Link } from "react-router"
import type { Game } from "../../features/games/types"

type Props = {
	data: Game
}

export default function GameCard({ data }: Props) {
	return (
		<Link to={`/game/${data.id}`}
		>
			<div key={data.id} className="bg-surface hover:scale-102 rounded-md overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer">
				<img
					src={data.background_image ?? ""}
					alt={`image-${data.id}`}
				/>

				<div className="p-6">
					<h1 className="text-2xl font-black wrap-break-words mb-4">
						{data.name}
					</h1>

					{/* Genres */}
					<div className="flex flex-wrap gap-2">
						{data.genres.map((genre) => (
							<div className="bg-foreground text-primary rounded-md px-2 py-1">
								<p className="text-sm font-semibold">{genre.name}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</Link>
	)
}
