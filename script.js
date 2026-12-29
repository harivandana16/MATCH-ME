const symbols = [
    "🍎", "🍎",
    "🍌", "🍌",
    "🍇", "🍇",
    "🍉", "🍉",
    "🍓", "🍓",
    "🍒", "🍒",
    "🥝", "🥝",
    "🍍", "🍍"
];

let firstCard = null;
let secondCard = null;

let lockBoard = false;

let currentTeam = 1;

let score1 = 0;
let score2 = 0;

let matchedPairs = 0;


// HTML elements

const gameBoard = document.getElementById("gameBoard");
const turnText = document.getElementById("turn");
const message = document.getElementById("message");

const score1Element = document.getElementById("score1");
const score2Element = document.getElementById("score2");

const team1Box = document.getElementById("team1Box");
const team2Box = document.getElementById("team2Box");


// Shuffle cards

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const randomIndex =
            Math.floor(Math.random() * (i + 1));

        [array[i], array[randomIndex]] =
        [array[randomIndex], array[i]];
    }
}


// Create game board

function createBoard() {

    gameBoard.innerHTML = "";

    let shuffledCards = [...symbols];

    shuffle(shuffledCards);

    shuffledCards.forEach((symbol) => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.dataset.symbol = symbol;

        card.innerHTML = `
            <div class="card-inner">

                <div class="card-back">
                    ?
                </div>

                <div class="card-front">
                    ${symbol}
                </div>

            </div>
        `;

        card.addEventListener("click", flipCard);

        gameBoard.appendChild(card);
    });
}


// Flip card

function flipCard() {

    if (lockBoard) {
        return;
    }

    if (this === firstCard) {
        return;
    }

    if (this.classList.contains("matched")) {
        return;
    }

    this.classList.add("flipped");


    // First card

    if (!firstCard) {

        firstCard = this;

        return;
    }


    // Second card

    secondCard = this;

    checkMatch();
}


// Check cards

function checkMatch() {

    const isMatch =
        firstCard.dataset.symbol ===
        secondCard.dataset.symbol;


    if (isMatch) {

        // Match

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        addPoint();

        matchedPairs++;

        message.innerText =
            `🎉 Team ${currentTeam} got a match!`;

        resetCards();


        // Same team gets another chance

        if (matchedPairs === symbols.length / 2) {

            setTimeout(showWinner, 700);
        }

    } else {

        // No match

        lockBoard = true;

        message.innerText =
            "❌ No match! Turn changes...";


        setTimeout(() => {

            firstCard.classList.remove("flipped");

            secondCard.classList.remove("flipped");

            resetCards();

            changeTeam();

        }, 1000);
    }
}


// Add point

function addPoint() {

    if (currentTeam === 1) {

        score1++;

        score1Element.innerText = score1;

    } else {

        score2++;

        score2Element.innerText = score2;
    }
}


// Reset selected cards

function resetCards() {

    firstCard = null;

    secondCard = null;

    lockBoard = false;
}


// Change team

function changeTeam() {

    if (currentTeam === 1) {

        currentTeam = 2;

    } else {

        currentTeam = 1;
    }

    updateTurn();
}


// Update turn display

function updateTurn() {

    turnText.innerText =
        `Team ${currentTeam} Turn`;


    team1Box.classList.toggle(
        "active",
        currentTeam === 1
    );


    team2Box.classList.toggle(
        "active",
        currentTeam === 2
    );
}


// Show winner

function showWinner() {

    if (score1 > score2) {

        message.innerHTML = `
            🏆 <strong>TEAM 1 WINS!</strong><br><br>
            🔵 Team 1: ${score1} Points<br>
            🔴 Team 2: ${score2} Points
        `;

    } else if (score2 > score1) {

        message.innerHTML = `
            🏆 <strong>TEAM 2 WINS!</strong><br><br>
            🔵 Team 1: ${score1} Points<br>
            🔴 Team 2: ${score2} Points
        `;

    } else {

        message.innerHTML = `
            🤝 <strong>IT'S A DRAW!</strong><br><br>
            🔵 Team 1: ${score1} Points<br>
            🔴 Team 2: ${score2} Points
        `;
    }
}


// Restart game

function restartGame() {

    score1 = 0;

    score2 = 0;

    matchedPairs = 0;

    currentTeam = 1;

    firstCard = null;

    secondCard = null;

    lockBoard = false;


    score1Element.innerText = "0";

    score2Element.innerText = "0";

    message.innerText = "";

    updateTurn();

    createBoard();
}


// Start game

createBoard();