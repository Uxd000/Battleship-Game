export default function createShip(length){
    let hits = 0;

    const hit = () => {
        hits++;
    };

    const isSunk = () => {
        if(hits >= length){
            return true;
        } else {
            return false;
        }
            
    };

    return{
        length,
        get hits(){
            return hits;
        },
        hit,
        isSunk,
    };
}

module.exports = createShip;