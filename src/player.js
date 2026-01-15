import createGameBoard from "./gameboard";

export default function createPlayer(type){
    const gameboard = createGameBoard();

    return{
        type,
        gameboard,
    };
}