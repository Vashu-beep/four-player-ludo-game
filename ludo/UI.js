import { COORDINATES_MAP, PLAYERS, STEP_LENGTH } from './constants.js';

const diceButtonElement = document.querySelector('#dice-btn');
const playerPiecesElements = {
    P1: document.querySelectorAll('[player-id="P1"].player-piece'),
    P2: document.querySelectorAll('[player-id="P2"].player-piece'),
    P3: document.querySelectorAll('[player-id="P3"].player-piece'),
    P4: document.querySelectorAll('[player-id="P4"].player-piece'),

    
}


export class UI {
    static listenDiceClick(callback) {
        diceButtonElement.addEventListener('click', callback);

    }

    static listenResetClick(callback) {
        document.querySelector('button#reset-btn').addEventListener('click', callback)

    }

    static listenPieceClick(callback) {
        document.querySelector('.player-pieces').addEventListener('click', callback)

    }

    
     
    static setPiecePosition(player, piece, newPosition) {
        if(!playerPiecesElements[player] || !playerPiecesElements[player][piece]) {
            console.error(`Player element of given player: ${player} and piece: ${piece} not found`)
            return;

        }

        const [x, y] = COORDINATES_MAP[newPosition];
        if(x === undefined || y === undefined) {
            console.error(`Invalid position: ${newPosition} for player: ${player} and piece: ${piece}`);
            return;
        }
        // Set the position of the piece
        if(isNaN(x) || isNaN(y)) {
            console.error(`Invalid coordinates for position: ${newPosition}`);
            return;
        }
        if(x < 0 || x > 100 || y < 0 || y > 100) {
            console.error(`Coordinates out of bounds for position: ${newPosition}`);
            return;
        }
        // Set the position of the piece
        // Convert x and y to percentage
        if(!playerPiecesElements[player][piece]) {
            console.error(`Piece element not found for player: ${player} and piece: ${piece}`);
            return;
        }
        if(!playerPiecesElements[player]) {
            console.error(`Player element not found for player: ${player}`);
            return;
        }
        if(!COORDINATES_MAP[newPosition]) {
            console.error(`Invalid position: ${newPosition}`);
            return;
        }
        


        const pieceElement = playerPiecesElements[player][piece];
        pieceElement.style.top = y * STEP_LENGTH + '%';
        pieceElement.style.left = x * STEP_LENGTH + '%';
        pieceElement.setAttribute('position', newPosition);
        pieceElement.setAttribute('player-id', player);
        pieceElement.setAttribute('piece', piece);
        pieceElement.classList.add('player-piece');
        pieceElement.classList.remove('highlight');
        pieceElement.classList.remove('killed');
        pieceElement.classList.remove('home');
        if(newPosition === 0) {
            pieceElement.classList.add('home');
        } else if(COORDINATES_MAP[newPosition] === undefined) {
            pieceElement.classList.add('killed');
        } else {
            pieceElement.classList.remove('killed');
        }
        pieceElement.classList.remove('highlight');
        pieceElement.classList.remove('active');
        pieceElement.classList.remove('inactive');
        pieceElement.classList.add('active');
        // Set the player ID
        pieceElement.setAttribute('player-id', player);
        // Set the piece number
        pieceElement.setAttribute('piece', piece);
        // Set the position attribute
        pieceElement.setAttribute('position', newPosition);
        // Set the class for the piece
        pieceElement.classList.add('player-piece');
        // Remove highlight class if it exists
        pieceElement.classList.remove('highlight');
        // Remove killed class if it exists
        pieceElement.classList.remove('killed');
        // Remove home class if it exists
        pieceElement.classList.remove('home');
        // Add home class if the piece is at home position
        if(newPosition === 0) {
            pieceElement.classList.add('home');
        }
        // Add killed class if the piece is killed
        if(COORDINATES_MAP[newPosition] === undefined) {
            pieceElement.classList.add('killed');
        } else {
            pieceElement.classList.remove('killed');
        }
        // Add active class if the piece is active
        pieceElement.classList.add('active');
        // Add inactive class if the piece is inactive
        pieceElement.classList.remove('inactive');
    }
        // Set the top and left position of the piece
        

     static setTurn(index) {
        if(index < 0 || index >= PLAYERS.length) {
            console.error('index out of bound!');
            return;
        }
    
        
        const player = PLAYERS[index];

        // Display player ID
        document.querySelector('.active-player span').innerText = player;

        const activePlayerBase = document.querySelector('.player-base.highlight');
        if(activePlayerBase) {
            activePlayerBase.classList.remove('highlight');
        }
        // highlight
        document.querySelector(`[player-id="${player}"].player-base`).classList.add('highlight')
    }

    static enableDice() {
        diceButtonElement.removeAttribute('disabled');
    }

    static disableDice() {
        diceButtonElement.setAttribute('disabled', '');
    }

    
    static highlightPieces(player, pieces) {
        pieces.forEach(piece => {
            const pieceElement = playerPiecesElements[player][piece];
            pieceElement.classList.add('highlight');
        })
    }

    static unhighlightPieces() {
        document.querySelectorAll('.player-piece.highlight').forEach(ele => {
            ele.classList.remove('highlight');
        })
    }

    static setDiceValue(value) {
        document.querySelector('.dice-value').innerText = value;
        
    }
}

// UI.setPiecePosition('P1', 0, 0);
// UI.setTurn(0);
// UI.setTurn(1);

// UI.disableDice();
// UI.enableDice();
// UI.highlightPieces('P1', [0]);
// UI.unhighlightPieces();
// UI.setDiceValue(5);   
