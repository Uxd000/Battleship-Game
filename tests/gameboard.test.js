const createGameBoard = require("../src/gameboard");



test("places a ship at given coordinates", () => {
    const board = createGameBoard();
    board.placeShip(3,[[0,0],[0,1],[0,2]]);
    expect(board.ships.length).toBe(1);
});

test("recieveAttack hits a ship at a correct coordinate", () => {

    const board = createGameBoard();
    board.placeShip(2,[[0,0],[0,1]]);

    board.receiveAttack([0,0]);

    expect(board.ships[0].ship.hits).toBe(1);
});


test("records missed attacks", () => {
    const board = createGameBoard();
    board.receiveAttack([9,9]);

    expect(board.missedAttack.length).toBe(1);
});

test("reports all ships sunk correctly", () => {

    const board = createGameBoard();
    board.placeShip(1,[[0,0]]);
    board.receiveAttack([0,0]);

    expect(board.allShipsSunk()).toBe(true);

});