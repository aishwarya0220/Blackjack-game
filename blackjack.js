
let player = {
    name: "Dharampal",
    chips: "$145"
}

let cardDisplay = []

let sum = 0 

let message = ""

let sumEl = document.getElementById("sumEl")

let messageEl = document.getElementById("messageEl")

let cardsEl = document.querySelector(".cards")

let isAlive = false

let hasBlackJack = false

let playerEl = document.getElementById("player-el")

console.log(playerEl)

playerEl.textContent = player.name + " " + player.chips

function startGame() {

    let firstCard = getRandomCard()

    let secondCard = getRandomCard()

    cardDisplay = [firstCard, secondCard]

    sum = firstCard + secondCard

    renderGame()

}


function getRandomCard() {
    let randomNumber = Math.floor(Math.random()*13) + 1
    if (randomNumber === 1){
        return 11
    } else if(randomNumber > 10){
        return 10
    } else {
        return randomNumber
    }
}



function renderGame() {
    if (sum > 21) {
        message = "BLNT"
        isAlive = false
        hasBlackJack = false
    } else if (sum === 21) {
        message = "You Won!"
        isAlive = false
        hasBlackJack = true
    } else {
        message = "Wish to draw next card?"
        isAlive = true
        hasBlackJack = false
    }
    sumEl.textContent = "Sum: " + sum
    
    messageEl.textContent = message

    

    cardsEl.textContent = "Cards: "

    for (let i=0 ; i < cardDisplay.length; i++) {
        cardsEl.textContent += cardDisplay[i] + " "
    }

}

function newCard() {
    if(isAlive === true && hasBlackJack === false){
        let newCard = getRandomCard()
        sum += newCard 
        cardDisplay.push(newCard)
        console.log(cardDisplay)
        
        renderGame()
    }

    
}