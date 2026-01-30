function SprawdźNawiasy(napis) {
	const stack = []

	const openToClose = {
		'(': ')',
		'„': '”',
		'»': '«'
	}

	const closeToOpen = {
		')': '(',
		'”': '„',
		'«': '»'
	}

	for (const ch of napis) {
		if (ch in openToClose) {
			stack.push(ch)
		}
		else if (ch in closeToOpen) {
			if (stack.length === 0)
				return { ok: false, error: 'nadmiarowe zamknięcie', znak: ch }

			const last = stack.pop()
			if (last !== closeToOpen[ch])
				return { ok: false, error: 'złe domknięcie', otwarcie: last, zamknięcie: ch }
		}
	}

	if (stack.length > 0) {
	  const brakujace = stack.map(o => openToClose[o]);

	  const ile = {};
	  for (const z of brakujace) {
		ile[z] = (ile[z] || 0) + 1;
	  }

	  return {
		ok: false,
		error: 'niedomknięte bloki',
		brakujace,
		ile
	  };
	}

	return { ok: true }
}
