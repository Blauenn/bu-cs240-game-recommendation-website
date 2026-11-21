import TeamMemberCard from "../componenets/About/TeamMemberCard"
import { teamMembers } from "../data/team"
import type { Team } from "../types/team"

export default function About() {
	const team: Team[] = teamMembers

	return (
		<div>
			<h1 className="text-2xl font-semibold mb-8">ABOUT US</h1>

			<div className="grid lg:grid-cols-2 gap-4">
				{team.map((member) => (
					<TeamMemberCard key={member.id} member={member} />
				))}
			</div>
		</div>
	)
}
