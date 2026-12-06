type Props = {
	label: string
	clickable?: boolean
}

export default function Badge({ label, clickable }: Props) {
	return (
		<div
			className={`bg-foreground text-primary rounded-md px-2 py-1 transition-all duration-200
			    ${clickable && "hover:bg-foreground/50 cursor-pointer"}`}>
			<p className="text-xs font-semibold">{label}</p>
		</div>
	)
}
