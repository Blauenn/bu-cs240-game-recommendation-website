import { useQuery } from "@tanstack/react-query"
import { getGameDetails } from "../api/getGameDetails"

export function useGameDetails(id: string) {
	return useQuery({
		queryKey: ["games", "details", id],
		queryFn: () => getGameDetails(id),
		staleTime: 999 * 60 * 1000,
		enabled: Boolean(id),
	})
}
