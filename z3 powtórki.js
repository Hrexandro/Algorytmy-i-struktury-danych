function WskażPowtórkę(liczby) {
	
	if (!Array.isArray(liczby) || liczby.length < 4) return []

	const seen = new Map()

	for (let i = 0; i <= liczby.length - 3; i++) {
		const sum = liczby[i] + liczby[i + 1] + liczby[i + 2]
		if (seen.has(sum)) return [seen.get(sum), i]
		seen.set(sum, i)
	}

	return []
}