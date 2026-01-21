import "./style.css";
import { initGame } from "./gameController";

if (!document.getElementById("content")) {
  const content = document.createElement("div");
  content.id = "content";
  document.body.appendChild(content);
}

document.addEventListener("DOMContentLoaded", () => {
  initGame();
});