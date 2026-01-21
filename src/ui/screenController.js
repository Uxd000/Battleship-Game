const contentDiv = document.getElementById("content"); 

function clearContent() {
  contentDiv.innerHTML = "";
}

export function renderPlacementBoard(player, shipSize, axis, onPlace, onRotate) {
  clearContent();

  const container = document.createElement("div");
  container.classList.add("container");

  const info = document.createElement("div");
  info.innerHTML = `<h1>Place your ships</h1><p>Placing ship length: <strong>${shipSize}</strong></p>`;
  
  const rotateBtn = document.createElement("button");
  rotateBtn.textContent = `Rotate Axis: ${axis.toUpperCase()}`;
  rotateBtn.id = "rotate-btn"; 
  rotateBtn.onclick = onRotate;

  const boardDiv = document.createElement("div");
  boardDiv.classList.add("board");

  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      
      const hasShip = player.gameboard.ships.some(shipObj => 
        shipObj.coordinates.some(([sx, sy]) => sx === x && sy === y)
      );
      if (hasShip) cell.classList.add("ship");

      cell.addEventListener("mouseenter", () => {
        const isValid = player.gameboard.isValidPlacement(shipSize, x, y, axis);
        highlightPreview(x, y, shipSize, axis, isValid, boardDiv);
      });
      
      cell.addEventListener("mouseleave", () => removePreview(boardDiv));
      cell.addEventListener("click", () => onPlace(x, y));
      boardDiv.appendChild(cell);
    }
  }

  container.append(info, rotateBtn, boardDiv);
  contentDiv.appendChild(container);
}

function highlightPreview(startX, startY, length, axis, isValid, boardDiv) {
  const cells = boardDiv.children;
  for (let i = 0; i < length; i++) {
    const tx = axis === "x" ? startX + i : startX;
    const ty = axis === "y" ? startY + i : startY;
    if (tx < 10 && ty < 10) {
      const index = ty * 10 + tx;
      cells[index].classList.add(isValid ? "preview-valid" : "preview-invalid");
    }
  }
}

function removePreview(boardDiv) {
  const cells = boardDiv.children;
  for (const cell of cells) {
    cell.classList.remove("preview-valid", "preview-invalid");
  }
}

export function renderBattleBoards(player, computer, onAttack, message = "Your Turn") {
  clearContent();
  
  const header = document.createElement("h1");
  header.textContent = message;
  contentDiv.appendChild(header);

  const container = document.createElement("div");
  container.classList.add("container");

  const pBoard = createBoardDiv(player.gameboard, false); 
  const pWrapper = document.createElement("div");
  pWrapper.innerHTML = "<h3>Your Board</h3>";
  pWrapper.appendChild(pBoard);

  const eBoard = createBoardDiv(computer.gameboard, true, onAttack); 
  const eWrapper = document.createElement("div");
  eWrapper.innerHTML = "<h3>Enemy Board</h3>";
  eWrapper.appendChild(eBoard);

  container.append(pWrapper, eWrapper);
  
  if (!onAttack) {
    const restartBtn = document.createElement("button");
    restartBtn.textContent = "Play Again";
    restartBtn.onclick = () => location.reload();
    contentDiv.appendChild(restartBtn);
  }

  contentDiv.appendChild(container);
}

function createBoardDiv(board, isEnemy, onClick) {
  const boardDiv = document.createElement("div");
  boardDiv.classList.add("board");

  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      const isHit = board.hits.some(([hx, hy]) => hx === x && hy === y);
      const isMiss = board.missedAttacks.some(([mx, my]) => mx === x && my === y);
      
      if (isHit) cell.classList.add("hit");
      else if (isMiss) cell.classList.add("miss");

      if (!isEnemy) {
        const hasShip = board.ships.some(obj => 
          obj.coordinates.some(([sx, sy]) => sx === x && sy === y)
        );
        if (hasShip) cell.classList.add("ship");
      }

      if (isEnemy && onClick && !isHit && !isMiss) {
        cell.addEventListener("click", () => onClick(x, y));
      } else if (isEnemy) {
        cell.style.cursor = "default";
      }

      boardDiv.appendChild(cell);
    }
  }
  return boardDiv;
}