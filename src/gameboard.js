const createShip = require("./ship");

function createGameBoard(){

    const ships = [];
    const missedAttack = [];

    const placeShip = (length,coordinates) => {
        const ship = createShip(length);
        ships.push({ship, coordinates});
    };


    const receiveAttack = (coord) => {
        for(let obj of ships){
            const index = obj.coordinates.findIndex(
                (c) => c[0] === coord[0] && c[1] === coord[1]
            );

            if (index !== -1) {
                obj.ship.hit();
                return;
            }
        }

        missedAttack.push(coord);
    };

    const allShipsSunk = () => {
        
        return ships.every(obj => obj.ship.isSunk());
        
    };



    return {
        ships,
        placeShip,
        missedAttack,
        receiveAttack,
        allShipsSunk,
    };
}

module.exports = createGameBoard;