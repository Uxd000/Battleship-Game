import createPlayer from "./player";
import { renderPlacementBoard, renderBattleBoards } from "./ui/screenController";

let player;
let computer;
let isGameOver = false;

const SHIP_SIZES = [4, 3, 3, 2, 2];
let currentShipIndex = 0;
let axis = "x"; 

export function initGame() {
  player = createPlayer("human");
  computer = createPlayer("computer");
  isGameOver = false;
  currentShipIndex = 0;
  
  renderPlacementBoard(player, SHIP_SIZES[0], axis, handlePlacementClick, toggleAxis);
}

function toggleAxis() {
  axis = axis === "x" ? "y" : "x";
  renderPlacementBoard(player, SHIP_SIZES[currentShipIndex], axis, handlePlacementClick, toggleAxis);
}

function handlePlacementClick(x, y) {
  const size = SHIP_SIZES[currentShipIndex];
  const success = player.gameboard.placeShip(size, x, y, axis);

  if (success) {
    currentShipIndex++;
    if (currentShipIndex < SHIP_SIZES.length) {
      renderPlacementBoard(player, SHIP_SIZES[currentShipIndex], axis, handlePlacementClick, toggleAxis);
    } else {
      placeComputerShips();
      renderBattleBoards(player, computer, handlePlayerAttack);
    }
  }
}

function placeComputerShips() {
  const sizes = [4, 3, 3, 2, 2];
  sizes.forEach(size => {
    let placed = false;
    while (!placed) {
      const x = Math.floor(Math.random() * 10);
      const y = Math.floor(Math.random() * 10);
      const ax = Math.random() > 0.5 ? "x" : "y";
      placed = computer.gameboard.placeShip(size, x, y, ax);
    }
  });
}

function handlePlayerAttack(x, y) {
  if (isGameOver) return;
  
  const playerResult = player.attack([x, y], computer.gameboard);
  
  if (computer.gameboard.allShipsSunk()) {
    isGameOver = true;
    renderBattleBoards(player, computer, null, "You Win!");
    return;
  }

  if (playerResult === "HIT") {
    renderBattleBoards(player, computer, handlePlayerAttack, "Direct HIT! Go again.");
    return; 
  }

  let computerResult = "HIT";
  
  while (computerResult === "HIT" && !isGameOver) {
    computerResult = computer.smartComputerAttack(player.gameboard);

    if (player.gameboard.allShipsSunk()) {
      isGameOver = true;
      renderBattleBoards(player, computer, null, "Computer Wins!");
      return;
    }
  }

  renderBattleBoards(player, computer, handlePlayerAttack, "Your Turn");
}