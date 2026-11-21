import { useQuery } from "@tanstack/react-query"
import { getGames } from "../api/getGames"

export function useGames(page = 1) {
	return useQuery({
		queryKey: ["games", page],
		queryFn: () => getGames(page),
	})
}

