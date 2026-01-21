import createGameBoard from "./gameboard";

export default function createPlayer(type) {
  const gameboard = createGameBoard();
  
  const attackQueue = []; 
  const previousShots = new Set(); 

  const attack = (coord, enemyBoard) => {
    return enemyBoard.receiveAttack(coord);
  };

  const smartComputerAttack = (enemyBoard) => {
    let x, y;

    if (attackQueue.length > 0) {
      [x, y] = attackQueue.shift();
    } else {
      do {
        x = Math.floor(Math.random() * 10);
        y = Math.floor(Math.random() * 10);
      } while (previousShots.has(`${x},${y}`));
    }

    if (previousShots.has(`${x},${y}`)) {
      return smartComputerAttack(enemyBoard); 
    }

    const result = enemyBoard.receiveAttack([x, y]);
    previousShots.add(`${x},${y}`);

    if (result === "HIT") {
      const neighbors = [
        [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]
      ];
      
      neighbors.forEach(([nx, ny]) => {
        if (nx >= 0 && nx < 10 && ny >= 0 && ny < 10 && !previousShots.has(`${nx},${ny}`)) {
          attackQueue.push([nx, ny]);
        }
      });
    }

    return result; 
  };

  return { type, gameboard, attack, smartComputerAttack };
}