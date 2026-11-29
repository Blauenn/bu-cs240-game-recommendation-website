import { useQuery } from "@tanstack/react-query"
import { getGames } from "../api/getGames"

export function useGames(page = 1, genre?: string) {
	return useQuery({
		queryKey: ["games", page, genre],
		queryFn: () => getGames(page, genre),
		staleTime: 999 * 60 * 1000,
	})
}

