const createGameBoard = require("./gameboard");

function createPlayer(type) {
  const gameboard = createGameBoard();
  const attack = (coord, enemyBoard) => {
    enemyBoard.receiveAttack(coord);
  };
  
  const randomAttack = (enemyBoard) => {
    let coord;
    do {
      coord = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10)
      ];
    } while (
      enemyBoard.missedAttack.some(
        c => c[0] === coord[0] && c[1] === coord[1]
      )
    );
  
    enemyBoard.receiveAttack(coord);
  };

  return {
    type,
    gameboard,
    randomAttack,
    attack,
  };
}

module.exports = createPlayer;
