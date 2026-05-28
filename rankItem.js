export class rankItem {
    constructor(name, items, color) {
        if (name === '7538276589346453') {
            alert("a bug will occur, if this name will be used")
        }
        this.name = name
        this.items = items
        this.color = color
    }

    getRankname() {
        return this.name
    }

    getItems() {
        return this.items
    }

    getColor() {
        return this.color
    }

    additem(item) {
        if (item === '') {
            console.error("No empty input please!!!")
        }
        const idx = this.items.indexOf(item)
        if (idx === -1) {
            this.items.push(item)
        } else {
            console.error("Item already exist")
        }
    }

    removeitem(item) {
        const idx = this.items.indexOf(item)
        if (idx !== -1) {
            this.items.splice(idx, 1)
        } else {
            console.error("Item doesn't exist")
        }
    }
}