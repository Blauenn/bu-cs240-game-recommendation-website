import { useEffect, useState } from "react"
import GameCard from "../componenets/Games/GameCard"
import GameCardSkeleton from "../componenets/Games/GameCardSkeleton"
import { useGames } from "../features/games/hooks/useGames"
import { PAGE_SIZE } from "../constants/webpage"
import GamesPagination from "../componenets/Games/GamesPagination"
import { useSearchParams } from "react-router"
import Breadcrumbs from "../componenets/UI/Breadcrumbs"
import GamesPaginationMobile from "../componenets/Games/GamesPaginationMobile"
import usePageTitle from "../hooks/usePageTitle"

export default function Games() {
	usePageTitle("Games")

	const [searchParams, setSearchParams] = useSearchParams()
	const developer = searchParams.get("developer") ?? undefined
	const publisher = searchParams.get("publisher") ?? undefined
	const tag = searchParams.get("tag") ?? undefined
	const platform = searchParams.get("platform") ?? undefined

	const setPage = (newPage: number) => {
		setSearchParams((prev) => {
			const params = new URLSearchParams(prev)
			params.set("page", String(newPage))
			return params
		})
	}

	const page = Math.max(
		1,
		Number(searchParams.get("page")) || 1
	)
	const [totalPageCount, setTotalPageCount] = useState(0)

	const { data, isPending, isError, error } = useGames(page, "indie", {
		developers: developer,
		publishers: publisher,
		tags: tag,
		platforms: platform,
	})

	useEffect(() => {
		if (data?.count !== undefined) {
			setTotalPageCount(data.count)
		}
	}, [data?.count])

	const totalPages = Math.ceil(totalPageCount / PAGE_SIZE)
	//
	// Scroll to the top of the page when the page is changed
	useEffect(() => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		})
	}, [page])

	if (isError) {
		return (
			<div>
				<h1>Error</h1>
				<p>{error.message}</p>
			</div>
		)
	}

	return (
		<>
			<div className="mb-8">
				<Breadcrumbs
					items={[
						{ label: "Home", href: "/" },
						{ label: "Games", href: `/games?page=${page}` },
					]}
				/>
			</div>

			{/* Masonry layout */}
			<div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mb-8">
				{!isPending ? (
					data.results.map((game) => (
						<div key={game.id} className="mb-4 break-inside-avoid">
							<GameCard game={game} />
						</div>
					))
				) : (
					Array.from({ length: PAGE_SIZE }).map((_, index) => (
						<div key={index} className="mb-4 break-inside-avoid">
							<GameCardSkeleton />
						</div>
					))
				)}
			</div>

			{/* Desktop */}
			<div className="hidden md:block">
				<GamesPagination
					currentPage={page}
					totalPages={totalPages}
					onPageChange={setPage}
				/>
			</div>

			{/* Mobile */}
			<div className="md:hidden">
				<GamesPaginationMobile
					currentPage={page}
					totalPages={totalPages}
					onPageChange={setPage}
				/>
			</div>
		</>
	)
}
