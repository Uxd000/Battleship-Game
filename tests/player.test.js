

import createPlayer from "../src/player";

test("player has a gameboard", () => {
  const player = createPlayer("human");
  expect(player.gameboard).toBeDefined();
});

test("player stores its type", () => {
  const player = createPlayer("computer");
  expect(player.type).toBe("computer");
});


test("player can attack enemy gameboard", () => {
  const player = createPlayer("human");
  const enemy = createPlayer("human");

  enemy.gameboard.placeShip(1, [[0,0]]);
  player.attack([0,0], enemy.gameboard);

  expect(enemy.gameboard.ships[0].ship.hits).toBe(1);
});

test("computer makes a valid random attack", () => {
  const computer = createPlayer("computer");
  const enemy = createPlayer("human");

  computer.randomAttack(enemy.gameboard);
  enemy.gameboard.placeShip(1, [[0,0]]);
  computer.randomAttack(enemy.gameboard);

  expect(
    enemy.gameboard.missedAttack.length +
    enemy.gameboard.ships[0].ship.hits
  ).toBeGreaterThanOrEqual(1);
});
