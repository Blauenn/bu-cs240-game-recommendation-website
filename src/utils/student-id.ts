export function formatStudentId(studentID: number | string) {
	const id = studentID.toString()

	return [
		id.slice(0, 1),
		id.slice(1, 3),
		id.slice(3, 6),
		id.slice(6, 9),
		id.slice(9, 10),
	].join("-")
}
