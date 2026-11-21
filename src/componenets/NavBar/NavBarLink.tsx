import { NavLink } from "react-router"

type Props = {
	to: string
	label: string
}

export default function NavBarLink({ to, label }: Props) {
	return (
		<NavLink
			to={to ?? "/"}
			className={({ isActive }) => `
			    text-2xl border-b-2 transition-all duration-200
			    ${isActive
					? "text-primary border-primary"
					: "border-foreground/0 hover:border-foreground"
				}
  `}
		>
			{label.toUpperCase()}
		</NavLink>
	)
}
