let boxes = document.querySelectorAll('.box')
let reset = document.querySelector('#resetGame')
let newgame = document.querySelector('#new-btn')
let msg = document.querySelector('#msg')
let msgbox = document.querySelector('.msg-box')

let turn = true;

const winpattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

function resetGame() {
    turn = true
    enablebox();
    msgbox.style.display = "none";

    
}




boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        if (turn) {
            box.innerText = "o";
            turn = false;
        }
        else{
            box.innerText = "x";
            turn = true
        }
        box.disabled = true;
        checkWInner();
    })
})
const disablebox = ()=>{
    for (box of boxes) {
        box.disabled = true;
    }
}
const enablebox = ()=>{
    for (box of boxes) {
        box.disabled = false;
        box.innerText = ""
    }
}

function showWinner(winner) {
    msg.innerHTML = `winner is ${winner}`;
    msgbox.style.display = "block";
    disablebox();
   
}

const checkWInner= ()=>{
   for (let patern of winpattern) {
    let pos1 = boxes[patern[0]].innerText;
    let pos2 = boxes[patern[1]].innerText;
    let pos3 = boxes[patern[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
        if (pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
        }
    }
        
   }
}

reset.addEventListener('click', resetGame);
newgame.addEventListener('click', resetGame);



