// 1. APPLICATION STATE
// - Holds the state of the application
// - This is the single source of truth for the application state

import { rankItem } from "./rankItem.js";

const ranking = [
    new rankItem('good', [], "#90be6d"),
    new rankItem('mid', [], "#fedd8b"),
    new rankItem('bad', [], "#f46161"),
]

const itemlist = ['apple', 'banana', 'grapefruit', 'lemonade', 'liccee', 'pineapple', 'pear', 'kiwi', 'mango']

// 2. STATE ACCESSORS/MUTATORS FN'S
// - Functions that allow us to get and set the state
// - Here we will create functions to add and remove from states

function storeState() {
    localStorage.setItem("ranking", JSON.stringify(ranking))
    localStorage.setItem("itemlist", JSON.stringify(itemlist))
}

function loadState() {
    const dataR = localStorage.getItem("ranking")
    const dataI = localStorage.getItem("itemlist")
    const dataT = localStorage.getItem("title")
    if (dataR && dataI && dataT) {
        ranking.length = 0
        const a = JSON.parse(dataR)
        a.forEach(e => ranking.push(new rankItem(e.name, e.items, e.color)))
        itemlist.length = 0
        const b = JSON.parse(dataI)
        b.forEach(e => itemlist.push(e))
        const c = JSON.parse(dataT)
        title.value = c
    } else {
        localStorage.setItem("title", JSON.stringify(title.value.trim()))
    }
}

function localStorageTitle() {
    const s = title.value.trim()
    localStorage.setItem("title", JSON.stringify(s))
}

function swap(idx1, idx2) {
    const h = ranking[idx2]
    ranking[idx2] = ranking[idx1]
    ranking[idx1] = h
}

function removeUnusedItem(idx) {
    if (idx !== -1) {
        itemlist.splice(idx, 1)
    }
}

function removeItemRank(rankitem, item) {
    rankitem.removeitem(item)
}

function removeRankItem(rankitem) {
    const idx = ranking.indexOf(rankitem)
    ranking.splice(idx, 1)
}

function moveItemToRank(rankitem, itemtext, parent) {
    if (parent !== rankitem.getRankname()) {
        if (parent === '7538276589346453') {
            const idx = itemlist.findIndex((val) => val === itemtext)
            itemlist.splice(idx, 1)
            rankitem.additem(itemtext)
        } else {
            const parentRank = ranking.find((val) => val.getRankname() === parent)
            parentRank.removeitem(itemtext)
            rankitem.additem(itemtext)
        }
    } else {
        console.error('item didn´t move at all')
    }
}

function moveItemToUnused(itemText, parent) {
    if (parent !== '7538276589346453') {
        const parentRank = ranking.find((val) => val.getRankname() === parent)
        parentRank.removeitem(itemText)
        itemlist.push(itemText)
    } else {
        console.error('item didn´t move at all')
    }
}

function createItemOnUnused(item) {
    itemlist.push(item)
}

function createRankOnRanking(rank, color) {
    ranking.push(new rankItem(rank, [], color))
}
// 3. DOM Node Refs
// - Static references to DOM nodes needed after the start of the application

const title = document.getElementById('header')
const rankingList = document.querySelector('.ranking')
const unusedItem = document.querySelector('.unused-item')
const inputRank = document.getElementById('input-rank')
const inputItem = document.getElementById('input-item')
const rankButton = document.getElementById('create-rank')
const itemButton = document.getElementById('create-item')
const rankColor = document.getElementById('input-color')

// 4. DOM Node Creation Fn's
// - Dynamic creation of DOM nodes needed upon user interaction
// - Here we will create a function that will create various items

function createRankElement(rankitem) {
    const rankItem = document.createElement('div')
    rankItem.className = 'rank'

    const header = document.createElement('div')
    header.className = 'rank-headline'
    header.style.backgroundColor = rankitem.getColor()
    const arrowup = document.createElement('img')
    arrowup.setAttribute('src', 'img/up-arrows.png')
    arrowup.addEventListener('click', () => swapRankwithbefore(rankitem))
    arrowup.classList.add('rank-image')

    const text = document.createElement('div')
    text.className = 'textline'
    const textcontent = document.createElement('p')
    textcontent.innerText = rankitem.getRankname()
    const remove = document.createElement('button')
    remove.innerText = 'X'
    remove.addEventListener('click', () => removeRankFromRanked(rankitem))
    text.append(textcontent, remove)

    const arrowdown = document.createElement('img')
    arrowdown.setAttribute('src', 'img/down.png')
    arrowdown.addEventListener('click', () => swapRankwithnext(rankitem))
    arrowdown.classList.add('rank-image')

    header.append(arrowup, text, arrowdown)
    rankItem.append(header)

    const items = document.createElement('div')
    items.className = 'item-list'
    for (const i of rankitem.getItems()) {
        const item = document.createElement('div')
        item.className = 'item'
        const itemtext = document.createElement('p')
        itemtext.innerText = i
        const removetext = document.createElement('button')
        removetext.innerText = 'X'
        removetext.addEventListener('click', () => removeItemFromRanked(rankitem, i))
        item.setAttribute('draggable', "true")
        item.addEventListener('dragstart', (event) => dragFromRank(event, rankitem, i))
        item.append(itemtext, removetext)
        items.append(item)
    }
    items.addEventListener('dragover', (event) => event.preventDefault())
    items.addEventListener('drop', (event) => dragToRank(event, rankitem))
    rankItem.append(items)

    return rankItem
}

function createItemElement(itemName) {
    const item = document.createElement('div')
    item.className = 'item'
    const itemtext = document.createElement('p')
    itemtext.innerText = itemName
    const removetext = document.createElement('button')
    removetext.innerText = 'X'
    removetext.addEventListener('click', () => removeItemFromUnused(itemName))
    item.setAttribute('draggable', "true")
    item.addEventListener('dragstart', (event) => dragFromUnused(event, itemName))
    item.append(itemtext, removetext)
    return item
}

// 5. RENDER FN
// - These functions will render the application state to the DOM
// - Here we will use a very naive but simple approach to re-render the list
// - IMPORTANT TAKEAWAY: The state drives the UI, any state change should trigger a re-render of the UI

function render() {
    rankingList.innerHTML = ''
    unusedItem.innerHTML = ''
    if (ranking.length === 0) {
        rankingList.classList.add("ranking-empty")
    } else {
        rankingList.classList.remove("ranking-empty")
    }
    for (const r of ranking) {
        const rankElement = createRankElement(r)
        rankingList.append(rankElement)
    }
    if (itemlist.length === 0) {
        unusedItem.classList.add("unused-empty")
    } else {
        unusedItem.classList.remove("unused-empty")
    }
    for (const i of itemlist) {
        const itemElement = createItemElement(i)
        unusedItem.append(itemElement)
    }
    storeState()
}

// 6. EVENT HANDLERS
// - These functions handle user interaction e.g. button clicks, key presses etc.
// - These functions will call the state mutators and then call the render function
// - The naming convention for the event handlers is `on<Event>`
// - Here we will create a function that will handle various function like adding items or ranks, removing with a button, swap 
// - ranks or drag items

function addNewRank() {
    const newRanktext = inputRank.value.trim()
    const newRankcolor = rankColor.value.trim()
    if (newRanktext === '') {
        alert('Please enter a text for ranks')
    } else {
        const idx = ranking.findIndex((val) => val.getRankname() === newRanktext)
        if (idx !== -1) {
            alert('Rank has to be different')
        } else {
            createRankOnRanking(newRanktext, newRankcolor)
        }
    }
    inputRank.value = ''
    render()
}

function addNewItem() {
    const newItemtext = inputItem.value.trim()
    if (newItemtext === '') {
        alert('Please enter a text for items')
    } else {
        const idx = itemlist.indexOf(newItemtext)
        if (idx !== -1) {
            alert('Item has to be different')
        } else {
            createItemOnUnused(newItemtext)
        }
    }
    inputItem.value = ''
    render()
}

function dragToUnused(event) {
    event.preventDefault()
    const itemText = event.dataTransfer.getData('data')
    const parent = event.dataTransfer.getData('parent')
    moveItemToUnused(itemText, parent)
    render()
}

function dragToRank(event, rankitem) {
    event.preventDefault()
    const itemtext = event.dataTransfer.getData('data')
    const parent = event.dataTransfer.getData('parent')
    moveItemToRank(rankitem, itemtext, parent)
    render()
}

function dragFromUnused(event, itemName) {
    event.dataTransfer.setData('data', itemName)
    event.dataTransfer.setData('parent', '7538276589346453')
}

function dragFromRank(event, rankitem, itemname) {
    event.dataTransfer.setData('data', itemname)
    event.dataTransfer.setData('parent', rankitem.getRankname())
}

function removeItemFromUnused(itemName) {
    const idx = itemlist.indexOf(itemName)
    removeUnusedItem(idx)
    render()
}

function removeItemFromRanked(rank, itemName) {
    removeItemRank(rank, itemName)
    render()
}

function swapRankwithnext(rankitem) {
    const idx = ranking.indexOf(rankitem)
    if (idx !== ranking.length - 1) {
        swap(idx, idx + 1)
    }
    render()
}

function removeRankFromRanked(rankitem) {
    removeRankItem(rankitem)
    render()
}

function swapRankwithbefore(rankitem) {
    const idx = ranking.indexOf(rankitem)
    if (idx !== 0) {
        swap(idx, idx - 1)
    }
    render()
}
// 7. INIT BINDINGS
// - These are the initial bindings of the event handlers

rankButton.addEventListener('click', () => addNewRank())

itemButton.addEventListener('click', () => addNewItem())

unusedItem.addEventListener('dragover', (event) => event.preventDefault())
unusedItem.addEventListener('drop', (event) => dragToUnused(event))

title.addEventListener('input', () => localStorageTitle())

// 8. INITIAL RENDER
// - Here will call the render function to render the initial state of the application

loadState()
render()