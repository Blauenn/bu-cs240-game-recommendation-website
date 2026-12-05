import { useQuery } from "@tanstack/react-query"
import { getGameDetails } from "../api/getGameDetails"

export function useGameDetails(id: string, enabled = true) {
	return useQuery({
		queryKey: ["games", "details", id],
		queryFn: () => getGameDetails(id),
		staleTime: 5 * 60 * 1000,
		enabled: enabled && Boolean(id),
	})
}
