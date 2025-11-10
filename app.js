
        document.addEventListener('DOMContentLoaded', () => {
            const gameBoard = document.getElementById('game-board');
            const pairsFoundElement = document.getElementById('pairs-found');
            const attemptsElement = document.getElementById('attempts');
            const timerElement = document.getElementById('timer');
            const restartBtn = document.getElementById('restart-btn');
            const hintBtn = document.getElementById('hint-btn');
            const winMessage = document.getElementById('win-message');
            const winStats = document.getElementById('win-stats');
            const playAgainBtn = document.getElementById('play-again-btn');
            const startBtn = document.getElementById('start-btn');
            const gameInfo = document.getElementById('game-info');
            const gameControls = document.getElementById('game-controls');
            const startContainer = document.getElementById('start-container');

            let cards = [];
            let flippedCards = [];
            let matchedPairs = 0;
            let attempts = 0;
            let timer = 0;
            let timerInterval;
            let canFlip = true;
            let totalPairs = 8;
            const symbols = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍓', '🍑', '🥝'];

            function initGame() {
                cards = [];
                flippedCards = [];
                matchedPairs = 0;
                attempts = 0;
                timer = 0;
                canFlip = true;

                pairsFoundElement.textContent = `0/${totalPairs}`;
                attemptsElement.textContent = '0';
                timerElement.textContent = '0s';
                gameBoard.innerHTML = '';

                let cardSymbols = [...symbols, ...symbols];
                cardSymbols = shuffleArray(cardSymbols);

                cardSymbols.forEach((symbol, index) => {
                    const card = document.createElement('div');
                    card.className = 'card';
                    card.dataset.symbol = symbol;
                    card.dataset.index = index;

                    const cardFront = document.createElement('div');
                    cardFront.className = 'card-front';
                    cardFront.textContent = symbol;

                    const cardBack = document.createElement('div');
                    cardBack.className = 'card-back';
                    cardBack.textContent = '?';

                    card.appendChild(cardFront);
                    card.appendChild(cardBack);

                    card.addEventListener('click', () => flipCard(card));
                    gameBoard.appendChild(card);
                    cards.push(card);
                });

                clearInterval(timerInterval);
                timerInterval = setInterval(() => {
                    timer++;
                    timerElement.textContent = `${timer}s`;
                }, 1000);
            }

            function flipCard(card) {
                if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) return;
                card.classList.add('flipped');
                flippedCards.push(card);

                if (flippedCards.length === 2) {
                    canFlip = false;
                    attempts++;
                    attemptsElement.textContent = attempts;
                    setTimeout(checkMatch, 800);
                }
            }

            function checkMatch() {
                const [card1, card2] = flippedCards;
                if (card1.dataset.symbol === card2.dataset.symbol) {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    pairsFoundElement.textContent = `${matchedPairs}/${totalPairs}`;
                    if (matchedPairs === totalPairs) endGame();
                } else {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                }
                flippedCards = [];
                canFlip = true;
            }

            function endGame() {
                clearInterval(timerInterval);
                winStats.textContent = `Completaste el juego en ${attempts} intentos y ${timer} segundos`;
                winMessage.classList.add('show');
                createConfetti();
            }

            function shuffleArray(array) {
                for (let i = array.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [array[i], array[j]] = [array[j], array[i]];
                }
                return array;
            }

            function createConfetti() {
                const colors = ['#ff6b8b', '#a78bfa', '#67e8f9', '#fde047', '#86efac', '#5a4fcf'];
                for (let i = 0; i < 100; i++) {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.style.left = Math.random() * 100 + '%';
                    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
                    confetti.style.animationDelay = Math.random() * 2 + 's';
                    document.body.appendChild(confetti);
                    setTimeout(() => confetti.remove(), 5000);
                }
            }

            function giveHint() {
                const unpairedCards = cards.filter(card =>
                    !card.classList.contains('matched') && !card.classList.contains('flipped')
                );
                if (unpairedCards.length >= 2) {
                    const card1 = unpairedCards[0];
                    const card2 = unpairedCards.find(card => card !== card1 && card.dataset.symbol === card1.dataset.symbol);
                    if (card2) {
                        card1.classList.add('flipped');
                        card2.classList.add('flipped');
                        setTimeout(() => {
                            card1.classList.remove('flipped');
                            card2.classList.remove('flipped');
                        }, 1500);
                    }
                }
            }

            // --- EVENTOS ---
            startBtn.addEventListener('click', () => {
                startContainer.style.display = 'none';
                gameInfo.style.display = 'flex';
                gameControls.style.display = 'flex';
                initGame();
            });

            restartBtn.addEventListener('click', initGame);
            hintBtn.addEventListener('click', giveHint);
            playAgainBtn.addEventListener('click', () => {
                winMessage.classList.remove('show');
                initGame();
            });

            // 🟢 Ya no iniciamos automáticamente el juego
        });