const createPlayer = require("./player");

function createGameController(){

    let player;
    let computer;
    let currentTurn;
    let gameOver = false;
 
    const startGame = () => {
        player = createPlayer("human");
        computer = createPlayer("computer");
        currentTurn = "player";
        gameOver = false;

        player.gameboard.placeShip(2,[[0,0],[0,1]]);
        computer.gameboard.placeShip(2,[[1,0],[1,1]]);
    };

    const playerAttack = (coord) => {
        if (gameOver || currentTurn !== "player") return;

        if(computer.gameboard.allShipsSunk()){
            gameOver = true;
            return;
        }

        currentTurn = "computer";
        computerTurn();
    };

    const computerTurn = () => {
        if(gameOver) return;

        computer.randomAttack(player.gameboard);

        if(player.gameboard.allShipsSunk()){
            
            gameOver = true;
            return;
        }

        currentTurn = "player";
    };

    const getState = () => ({
        playerBoard: player.gameboard,
        computerBoard: computer.gameboard,
        currentTurn,
        gameOver,
    });

    return {
        startGame,
        playerAttack,
        getState,
    };
}

module.exports = createGameController;
