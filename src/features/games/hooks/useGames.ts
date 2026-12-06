import { useQuery } from "@tanstack/react-query"
import { getGames } from "../api/getGames"
import type { GameFilters } from "../types"

export function useGames(
	page = 1,
	genre = "indie",
	filters: GameFilters = {},
) {
	return useQuery({
		queryKey: ["games", page, genre, filters],
		queryFn: () => getGames(page, genre, filters),
		staleTime: 5 * 60 * 1000,
	})
}
