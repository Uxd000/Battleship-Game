import createShip from "../src/ship";

test("ship stores its length", () => {
    const ship = createShip(3);
    expect(ship.length).toBe(3);
});

test("ship starts with 0 hits", () => {
    const ship = createShip(3);
    expect(ship.hits).toBe(0);
});

test("hit() increases hits", () => {
    const ship = createShip(3);
    ship.hit();
    expect(ship.hits).toBe(1); 
});

test("isSunk() return false when not sunk", () => {
    const ship = createShip(3);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
});

test("isSunk() to return true when hits equal ship length", () => {
    const ship = createShip(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

