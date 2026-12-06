import { useQuery } from "@tanstack/react-query"
import { getGameDetails } from "../api/getGameDetails"

export function useGameDetails(slug: string, enabled = true) {
	return useQuery({
		queryKey: ["games", "details", slug],
		queryFn: () => getGameDetails(slug),
		staleTime: 5 * 60 * 1000,
		enabled: enabled && Boolean(slug),
	})
}
