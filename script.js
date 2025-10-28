const icons = [
    '🚀', '🍕', '🐱', '🎸', '💡', '🏆', '💎', '🔑'
];

const allCards = [...icons, ...icons];

let flippedCards = []; 
let matchedPairs = 0;
let moves = 0;
let lockBoard = false; 
const gameBoard = document.getElementById('game-board');
const movesCountDisplay = document.getElementById('moves-count');
const restartBtn = document.getElementById('restart-btn');
const gameModal = document.getElementById('game-modal');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

/**
 
 * @param {Array} 
 * @returns {Array}
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; 
    }
    return array;
}

/**
 
 * @param {string}
 * @param {number} 
 * @returns {HTMLElement} 
 */
function createCard(icon, index) {
    const cardContainer = document.createElement('div');
    cardContainer.classList.add('card-container');
    cardContainer.dataset.icon = icon; 
    cardContainer.dataset.index = index;
    cardContainer.addEventListener('click', flipCard);

    cardContainer.innerHTML = `
        <div class="card-inner">
            <div class="card-face card-front">${icon}</div>
            <div class="card-face card-back">?</div>
        </div>
    `;
    return cardContainer;
}


function flipCard() {
    if (lockBoard) return;
    if (this.classList.contains('flipped')) return; 
    if (flippedCards.length === 2) return; 

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}


function checkMatch() {
    lockBoard = true; 
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.icon === card2.dataset.icon;

    moves++;
    movesCountDisplay.textContent = moves;

    if (isMatch) {
        disableCards(card1, card2);
    } else {
        unflipCards();
    }
}

/**

 * @param {HTMLElement} 
 * @param {HTMLElement} 
 */
function disableCards(card1, card2) {
    
    card2.classList.add('matched');
    
    card1.removeEventListener('click', flipCard);
    card2.removeEventListener('click', flipCard);
    
    matchedPairs++;
    flippedCards = []; 
    lockBoard = false; 

    if (matchedPairs === icons.length) {
        showWinModal();
    }
}

function unflipCards() {
    setTimeout(() => {
        
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        
        flippedCards = [];
        lockBoard = false; 
    }, 1000); 
}


function showWinModal() {
    finalMovesDisplay.textContent = moves;
    gameModal.classList.remove('hidden');
}


function newGame() {
  
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    movesCountDisplay.textContent = 0;
    gameModal.classList.add('hidden');

    
    gameBoard.innerHTML = '';
    
  
    const shuffledCards = shuffleArray([...allCards]); 
    shuffledCards.forEach((icon, index) => {
        const cardElement = createCard(icon, index);
        gameBoard.appendChild(cardElement);
    });
}


restartBtn.addEventListener('click', newGame);
playAgainBtn.addEventListener('click', newGame);

window.onload = newGame;
