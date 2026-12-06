
import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

type CollectionsState = {
	favorites: number[]
	wishlists: number[]

	addFavorite: (gameId: number) => void
	removeFavorite: (gameId: number) => void
	toggleFavorite: (gameId: number) => void

	addWishlist: (gameId: number) => void
	removeWishlist: (gameId: number) => void
	toggleWishlist: (gameId: number) => void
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
