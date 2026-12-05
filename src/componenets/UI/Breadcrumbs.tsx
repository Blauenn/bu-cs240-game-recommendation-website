
import { Link } from "react-router"
import { CaretRightIcon } from "@phosphor-icons/react"

type BreadcrumbItem = {
	label: string
	href?: string
}

type Props = {
	items: BreadcrumbItem[]
}

export default function Breadcrumbs({ items }: Props) {
	return (
		<nav aria-label="Breadcrumb">
			<ol className="flex items-center gap-2 flex-wrap">
				{items.map((item, index) => {
					const isLast = index === items.length - 1

					return (
						<li
							key={`${item.label}-${index}`}
							className="flex items-center gap-2"
						>
							{index !== 0 && (
								<CaretRightIcon
									size={16}
									weight="bold"
									className="opacity-50"
								/>
							)}

							{item.href && !isLast ? (
								<Link
									to={item.href}
									className="opacity-50 hover:opacity-100 transition-all duration-200"
								>
									{item.label}
								</Link>
							) : (
								<span
									className={isLast ? "font-bold" : "opacity-60"}
								>
									{item.label}
								</span>
							)}
						</li>
					)
				})}
			</ol>
		</nav>
	)
}

