let playerScore = 0;
let aiScore = 0;
let playerChoice = '';
let aiChoice = '';
let gameStarted = false;

const results = {
    rock: {beats: 'scissors', losesTo: 'paper'},
    paper: {beats: 'rock', losesTo: 'scissors'},
    scissors: {beats: 'paper', losesTo: 'rock'}
};

const emojis = {
    rock: 'fa-hand-rock',
    paper: 'fa-hand-paper',
    scissors: 'fa-hand-scissors'
};

function playRound(choice) {
    if (!gameStarted) return;
    
    playerChoice = choice;
    aiChoice = getAIChoice();
    
    displayChoice('playerDisplay', playerChoice, true);
    displayChoice('aiDisplay', aiChoice, true);
    
    const result = determineWinner(playerChoice, aiChoice);
    showResult(result);
}

function displayChoice(id, choice, isPlayer) {
    const display = document.getElementById(id);
    display.innerHTML = `<i class="fas ${emojis[choice]}"></i>`;
    display.classList.remove('selected', 'lose');
}

function getAIChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(player, ai) {
    if (player === ai) {
        return 'tie';
    } else if (results[player].beats === ai) {
        playerScore++;
        document.getElementById('playerScore').textContent = playerScore;
        return 'win';
    } else {
        aiScore++;
        document.getElementById('aiScore').textContent = aiScore;
        return 'lose';
    }
}

function showResult(result) {
    const resultDiv = document.getElementById('result');
    resultDiv.classList.remove('win', 'lose', 'tie');
    
    if (result === 'win') {
        resultDiv.classList.add('win');
        resultDiv.textContent = '🎉 Vous gagnez ce round!';
    } else if (result === 'lose') {
        resultDiv.classList.add('lose');
        resultDiv.textContent = '😔 Vous perdez ce round';
    } else {
        resultDiv.classList.add('tie');
        resultDiv.textContent = '🤝 Égalité!';
    }
    
    // Vérifier si la partie est terminée
    if (playerScore === 3) {
        setTimeout(() => {
            alert('🏆 Félicitations! Vous avez gagné la partie!');
            resetGame();
        }, 1000);
    } else if (aiScore === 3) {
        setTimeout(() => {
            alert('😔 Vous avez perdu la partie. Essayez encore!');
            resetGame();
        }, 1000);
    }
}

function resetGame() {
    playerScore = 0;
    aiScore = 0;
    gameStarted = false;
    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('aiScore').textContent = aiScore;
    document.getElementById('result').textContent = '';
    document.getElementById('playerDisplay').innerHTML = '<i class="fas fa-hand-rock"></i>';
    document.getElementById('aiDisplay').innerHTML = '<i class="fas fa-question"></i>';
    gameStarted = true;
}

// Initialisation
gameStarted = true;

