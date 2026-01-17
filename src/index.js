import createGameController from "./gameController";

const game = createGameController();

game.startGame();

console.log(game.getState);

game.playerAttack([1,0]);
console.log(game.getState());
