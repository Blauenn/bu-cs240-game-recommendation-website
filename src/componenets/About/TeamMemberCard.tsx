import type { Team } from "../../types/team"
import { formatStudentId } from "../../utils/student-id"

type Props = {
	member: Team
}

export default function TeamMemberCard({ member }: Props) {
	return (
		<div className="bg-surface rounded-md p-6 flex flex-col self-stretch">
			<div className="sm:flex items-center gap-8 mb-6">
				{/* Image */}
				<div className="w-full sm:w-64 aspect-square rounded-full bg-accent overflow-hidden shadow-sm shadow-primary/50 mb-4">
					<img
						src={member.imageUrl}
						alt={`image-of-${member.id}`}
						className="w-full h-full object-fit"
					/>

				</div>

				<div className="self-start mt-8">
					{/* First name */}
					<h2 className="text-3xl sm:text-4xl text-primary font-bold mb-1 text-wrap break-all">
						{member.firstName.toUpperCase()}
					</h2>
					{/* Last name */}
					<h2 className="text-3xl sm:text-4xl text-primary font-bold mb-1 sm:mb-4 text-wrap break-all">
						{member.lastName.toUpperCase()}
					</h2>

					{/* Student ID */}
					<h3 className="text-lg font-bold text-foreground/50">
						{formatStudentId(member.id)}
					</h3>
				</div>
			</div>

			{/* Responsibilities */}
			<div className="mt-auto border-t-2 border-accent bg-foreground/10 px-3 py-2">
				<h3 className="text-lg font-bold mb-1">
					RESPONSIBILITIES
				</h3>
				<ul className="list-inside">
					{member.responsibilities.map((task, index) => (
						<li key={index} className="list-disc">{task}</li>
					))}
				</ul>
			</div>
		</div>
	)
}
