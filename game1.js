let butn1 = document.querySelectorAll(".butn");
let reset = document.querySelector("#reset-btn");
let msgcontainer = document.querySelector(".winerclass");
let winbutn = document.querySelector("#win");
let yourturn = true;

const winner = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


const resetboxes = () => {
    yourturn = true;
    enableBoxes();
    msgcontainer.classList.add("hide"); 
};

const enableBoxes = () => {
    for(let box of butn1) {
        box.disabled = false; 
        box.innerText = "";
    }
};

butn1.forEach((butn) => {
    butn.addEventListener("click", () => {
        if (!butn.innerText) { 
            butn.innerText = yourturn ? "X" : "O";
            yourturn = !yourturn;
            checkwinner();
        }
    });
});

const showwinner = (winner) => {
    winbutn.innerText = `Congratulations! ${winner} is the winner!`;
    msgcontainer.classList.remove("hide");
 
    for(let box of butn1) {
        box.disabled = true;
    }
};


function checkwinner() {
    for (let pattern of winner) {
        let poss1val = butn1[pattern[0]].innerText;
        let poss2val = butn1[pattern[1]].innerText;
        let poss3val = butn1[pattern[2]].innerText;

        if (poss1val && poss1val === poss2val && poss2val === poss3val) {
            showwinner(poss1val);
            return;
        }
    }
  
    if ([...butn1].every(box => box.innerText)) {
        winbutn.innerText = "It's a Draw!";
        msgcontainer.classList.remove("hide");
    }
}

reset.addEventListener("click", resetboxes);
