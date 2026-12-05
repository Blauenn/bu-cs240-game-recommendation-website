import { CaretDoubleLeftIcon, CaretDoubleRightIcon } from "@phosphor-icons/react"

type Props = {
	currentPage: number
	totalPages: number
	onPageChange: (page: number) => void
}

export default function GamesPagination({
	currentPage,
	totalPages,
	onPageChange,
}: Props) {
	const pagesPerGroup = 10

	const currentGroup = Math.ceil(currentPage / pagesPerGroup)

	const startPage = (currentGroup - 1) * pagesPerGroup + 1
	const endPage = Math.min(
		startPage + pagesPerGroup - 1,
		totalPages
	)

	const pages = Array.from(
		{ length: endPage - startPage + 1 },
		(_, index) => startPage + index
	)

	const paginationButtonStyles = "w-10 h-12 rounded-md flex items-center justify-center transition-all duration-200"

	return (
		<div className="w-full flex items-center justify-center">
			<div className="flex items-center justify-center gap-2">
				{/* Previous group */}
				<button
					disabled={startPage === 1}
					onClick={() => onPageChange(startPage - 1)}
					className={`bg-surface ${paginationButtonStyles} 
					    ${startPage === 1
							? "opacity-40"
							: "opacity-100 hover:bg-primary cursor-pointer"}
					    `}
				>
					<CaretDoubleLeftIcon size={20} weight="bold" />
				</button>

				{/* Page numbers */}
				{pages.map((page) => (
					<button
						key={page}
						onClick={() => onPageChange(page)}
						disabled={page === currentPage}
						className={`${paginationButtonStyles} 
						    ${page === currentPage
								? "bg-primary text-white"
								: "bg-surface hover:bg-primary cursor-pointer"
							}`}
					>
						<p className="text-lg">{page}</p>
					</button>
				))}

				{/* Next group */}
				<button
					disabled={endPage === totalPages}
					onClick={() => onPageChange(endPage + 1)}
					className={`bg-surface ${paginationButtonStyles} 
					    ${endPage === totalPages
							? "opacity-40"
							: "opacity-100 hover:bg-primary cursor-pointer"}
					    `}
				>
					<CaretDoubleRightIcon size={20} weight="bold" />
				</button>
			</div>
		</div>
	)
}

