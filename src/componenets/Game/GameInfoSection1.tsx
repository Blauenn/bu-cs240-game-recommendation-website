import type { GameDetails } from "../../features/games/types"
import GameDevelopers from "./GameDevelopers"
import GamePlatforms from "./GamePlatforms"
import GamePublishers from "./GamePublishers"
import GameStores from "./GameStores"
import GameTags from "./GameTags"

type Props = {
	detailData: GameDetails
}

export default function GameInfoSection1({ detailData }: Props) {
	return (
		<>
			<div className="grid grid-cols-2 gap-8 mb-8">
				{/* Developers */}
				<div>
					<h1 className="text-2xl font-bold mb-4">DEVELOPERS</h1>
					<GameDevelopers developers={detailData.developers} />
				</div>

				{/* Publishers */}
				<div>
					<h1 className="text-2xl font-bold mb-4">PUBLISHERS</h1>
					<GamePublishers publishers={detailData.publishers} />
				</div>
			</div>

			{/* Tags */}
			<div className="mb-8">
				<h1 className="text-2xl font-bold mb-4">TAGS</h1>
				<GameTags tags={detailData.tags} />
			</div>

			{/* Platforms */}
			<div className="mb-8">
				<h1 className="text-2xl font-bold mb-4">PLATFORMS</h1>
				<GamePlatforms platforms={detailData.platforms} />
			</div>

			{/* Stores */}
			<div className="mb-8">
				<h1 className="text-2xl font-bold mb-4">WHERE TO BUY</h1>
				<GameStores stores={detailData.stores} />
			</div>
		</>
	)
}
