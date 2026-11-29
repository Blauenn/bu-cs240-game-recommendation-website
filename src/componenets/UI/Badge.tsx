type Props = {
	label: string
}

export default function Badge({ label }: Props) {
	return (
		<div
			className="bg-foreground text-primary rounded-md px-2 py-1">
			<p className="text-xs font-semibold">{label}</p>
		</div>
	)
}
