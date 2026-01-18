// let boxes=document.querySelectorAll(".box");
// let resetBtn=document.querySelector("#reset-btn");
// let newGameBtn=document.querySelector("#new-btn");
// let msgContainer = document.querySelector(".msg-container");
// let msg=document.querySelector("#msg");
// let turn0=true;//playerX,player0

// const winpatterns=[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8],
// ];

// boxes.forEach((box) => {
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turn0){
//          box.innerText="0";
//          turn0=false;
//         }else{
//             box.innerText="X";
//             turn0=true;
//         }   
//         box.ariaDisabled=true;
        
//         checkwinner();  
//     });
// });

// const showWinner=(Winner)=>{
//     msg.innerText='Congratulation,Winner is ${winner}';
//     msgContainer.classList.remove("hide");

// }


// const checkwinner=()=>{
//     for(pattern of winpatterns){
//        let pos1Val=boxes[pattern[0]].innerText;
//        let pos2Val=boxes[pattern[1]].innerText;
//        let pos3Val=boxes[pattern[2]].innerText;


//       if (pos1Val != "" && pos2Val != "" && pos3val != ""){
//         if(pos1Val == pos2Val && pos2Val === pos3Val)
//             console.log("winner")
//       }
//     }

// }



let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");

let turnO = true; // true = O, false = X

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Add click to each box
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

// Check winner
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      alert(`Winner is ${pos1}`);
      disableBoxes();
      return;
    }
  }
};

// Disable all boxes
const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

// Enable & reset boxes
const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
  turnO = true;
};

// Reset game
resetBtn.addEventListener("click", () => {
  enableBoxes();
});
