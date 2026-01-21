import createShip from "./ship";

export default function createGameBoard() {
  const ships = [];
  const missedAttacks = [];
  const hits = [];

  const isValidPlacement = (length, x, y, axis) => {
    if (axis === "x" && x + length > 10) return false;
    if (axis === "y" && y + length > 10) return false;

    for (let i = 0; i < length; i++) {
      const curX = axis === "x" ? x + i : x;
      const curY = axis === "y" ? y + i : y;
      
      const hasShip = ships.some((obj) =>
        obj.coordinates.some(([sx, sy]) => sx === curX && sy === curY)
      );
      if (hasShip) return false;
    }
    return true;
  };

  const placeShip = (length, x, y, axis = "x") => {
    if (!isValidPlacement(length, x, y, axis)) return false;

    const coordinates = [];
    for (let i = 0; i < length; i++) {
      coordinates.push(axis === "x" ? [x + i, y] : [x, y + i]);
    }

    ships.push({ ship: createShip(length), coordinates });
    return true;
  };

  const receiveAttack = ([x, y]) => {
    const foundShip = ships.find((obj) =>
      obj.coordinates.some(([sx, sy]) => sx === x && sy === y)
    );

    if (foundShip) {
      foundShip.ship.hit();
      hits.push([x, y]);
      return "HIT"; 
    } else {
      missedAttacks.push([x, y]);
      return "MISS";
    }
  };

  const allShipsSunk = () => ships.every((obj) => obj.ship.isSunk());

  return { ships, missedAttacks, hits, placeShip, receiveAttack, allShipsSunk, isValidPlacement };
}