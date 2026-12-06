
import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

type CollectionsState = {
	favorites: string[]
	wishlists: string[]

	addFavorite: (gameId: string) => void
	removeFavorite: (gameId: string) => void
	toggleFavorite: (gameId: string) => void

	addWishlist: (gameId: string) => void
	removeWishlist: (gameId: string) => void
	toggleWishlist: (gameId: string) => void
}

export const useCollectionsStore = create<CollectionsState>()(
	persist(
		(set) => ({
			favorites: [],
			wishlists: [],

			// Favorites
			addFavorite: (gameId) =>
				set((state) => ({
					favorites: state.favorites.includes(gameId)
						? state.favorites
						: [...state.favorites, gameId],
				})),

			removeFavorite: (gameId) =>
				set((state) => ({
					favorites: state.favorites.filter((id) => id !== gameId),
				})),

			toggleFavorite: (gameId) =>
				set((state) => ({
					favorites: state.favorites.includes(gameId)
						? state.favorites.filter((id) => id !== gameId)
						: [...state.favorites, gameId],
				})),

			// Wishlists
			addWishlist: (gameId) =>
				set((state) => ({
					wishlists: state.wishlists.includes(gameId)
						? state.wishlists
						: [...state.wishlists, gameId],
				})),

			removeWishlist: (gameId) =>
				set((state) => ({
					wishlists: state.wishlists.filter((id) => id !== gameId),
				})),

			toggleWishlist: (gameId) =>
				set((state) => ({
					wishlists: state.wishlists.includes(gameId)
						? state.wishlists.filter((id) => id !== gameId)
						: [...state.wishlists, gameId],
				})),
		}),
		{
			name: "collections",
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({
				favorites: state.favorites,
				wishlists: state.wishlists,
			}),
		}
	)
)
