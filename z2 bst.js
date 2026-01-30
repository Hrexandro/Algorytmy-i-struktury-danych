class BST {
	constructor() {
		this.root = null
	}
	add(key) {
		//todo
		const newNode = { key: key, left: null, right: null }

		if (this.root === null) {
			this.root = newNode
			return true
		}

		let current = this.root
		while (current !== null) {
			if (key === current.key) {
				return false // Klucz już istnieje
			}

			if (key < current.key) {
				if (current.left === null) {
					current.left = newNode
					return true
				}
				current = current.left
			} else {
				if (current.right === null) {
					current.right = newNode
					return true
				}
				current = current.right
			}
		}
		//zwracać false, gdy klucz wcześniej występował
	}
	contains(key) {
		let node = this.root
		while(node != null)
			if(key == node.key)
				return true
			else if(key < node.key)
				node = node.left
			else
				node = node.right
		return false
	}
}