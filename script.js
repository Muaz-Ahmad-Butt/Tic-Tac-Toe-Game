// Accessing all the Buttons//

let btn          =   document.querySelectorAll(".box");
let resetButton  =   document.querySelector(".reset");
let msg          =   document.querySelector(".msg")
let msgContainer =   document.querySelector(".msg-container")
let rstButton    =   document.querySelector("#reset")
let newGameBtn   =   document.querySelector("#new-btn")

//Turns of PlayerX and PlayerY//

let turn = "x";
let count = 0;
btn.forEach((box) => {
  box.addEventListener("click" , () => {
    if (turn === "x") {
      box.innerText = "X";
      turn = "o"
    } else if (turn === "o") {
      box.innerText = "O";
      turn = "x";
    }
    box.disabled = true;
    checkWinner();
    count++;
    let isWinner = checkWinner();
    if (count === 9 &&  !isWinner) {
      showDraw();
    }
  })
});




// Winning Patterns //

const winningPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

//Winning and Drawing  Functions//

const showDraw = () => {
  msg.innerText = " Draw ! "
  msgContainer.style.visibility = "visible";
}

const showWinner = (winner) => {
  msg.innerText = `Congratulations , You Win ${winner} ! `
  msgContainer.style.visibility = "visible";
}

//Winning Condition//

let checkWinner = () => {
  for (let pattern of winningPatterns) {
    let pos1val = btn[pattern[0]].innerText;
    let pos2val = btn[pattern[1]].innerText;
    let pos3val = btn[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val && pos1val === pos3val) {
          for (let box of btn) {
          showWinner(pos1val);
          box.disabled = true;
        }
      return true;
     }
   }
 }
}

//---Reset / NewGame--- //

  const resetGame = () => {
  turn = "x";
  for (let box of btn) {
    box.disabled = false;
    box.innerText = "";
  }
  msgContainer.style.visibility = "hidden";
}

rstButton.addEventListener("click" , resetGame);
newGameBtn.addEventListener("click" , resetGame);
