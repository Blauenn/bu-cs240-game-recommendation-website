import { useQuery } from "@tanstack/react-query"
import { getGameScreenshots } from "../api/getGameScreenshots"

export function useGameScreenshots(id?: string) {
	return useQuery({
		queryKey: ["games", "screenshots", id],
		queryFn: () => {
			if (!id) {
				throw new Error("Game ID is required")
			}

			return getGameScreenshots(id)
		},
		staleTime: 5 * 60 * 1000,
		enabled: Boolean(id),
	})
}
