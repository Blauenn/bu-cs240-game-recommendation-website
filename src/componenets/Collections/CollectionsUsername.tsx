import { useState } from "react"
import { useUserStore } from "../../stores/userStore"
import { CheckCircleIcon, PencilIcon, XCircleIcon } from "@phosphor-icons/react"

export default function CollectionsUsername() {
	const username = useUserStore((state) => state.username)
	const setUsername = useUserStore((state) => state.setUsername)

	const [isEditing, setIsEditing] = useState(false)
	const [editedUsername, setEditedUsername] = useState(username)

	function handleSave() {
		if (!editedUsername.trim()) return

		setUsername(editedUsername.trim())
		setIsEditing(false)
	}

	function handleCancel() {
		setEditedUsername(username)
		setIsEditing(false)
	}

	return (
		<>
			<p className="opacity-50 font-bold mb-2">
				Game collections of...
			</p>

			<div className="flex items-center gap-6">
				{isEditing ? (
					<>
						<input
							autoFocus
							value={editedUsername}
							onChange={(e) => setEditedUsername(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter") handleSave()
								if (e.key === "Escape") handleCancel()
							}}
							className="w-full max-w-lg bg-transparent border-b-2 border-primary text-5xl font-black uppercase outline-none"
						/>

						<div className="flex items-center gap-2">
							<button
								onClick={handleSave}
								title="Save username"
								className="opacity-50 hover:opacity-100 hover:text-green-300 transition-all duration-200 cursor-pointer"
							>
								<CheckCircleIcon size={32} weight="fill" />
							</button>
							<button
								onClick={handleCancel}
								title="Cancel editing"
								className="opacity-50 hover:opacity-100 hover:text-red-300 transition-all duration-200 cursor-pointer"
							>
								<XCircleIcon size={32} weight="fill" />
							</button>
						</div>
					</>
				) : (
					<>
						<h1 className="text-5xl font-black">
							{username.toUpperCase()}
						</h1>

						<button
							onClick={() => {
								setEditedUsername(username)
								setIsEditing(true)
							}}
							className="group"
							title="Edit username"
						>
							<PencilIcon
								size={32}
								weight="duotone"
								className="opacity-40 group-hover:opacity-100 transition-all duration-200 cursor-pointer"
							/>
						</button>
					</>
				)}
			</div>
		</>
	)
}
