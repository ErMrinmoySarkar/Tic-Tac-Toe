let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let winMsg = document.querySelector("#msg");

let turnO = true; //here two players like - (playerX playerO)

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]; 

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    winMsg.innerText = `Congratulation, Winner is ${winner}`;
    msgContainer.classList.remove("hiden");
    disableBoxes();
    winningAnimation();

};

const checkWinner = () =>{
    if(count === 9){
        winMsg.innerText = "Oops! Game is Draw, please try again...";
        msgContainer.classList.remove("hiden");
    };
    
    for(let pattern of winPattern){
        let pas1Val = boxes[pattern[0]].innerText;
        let pas2Val = boxes[pattern[1]].innerText;
        let pas3Val = boxes[pattern[2]].innerText;

        if(pas1Val != "" && pas2Val != "" && pas3Val != ""){
            if(pas1Val === pas2Val && pas2Val === pas3Val){
                showWinner(pas1Val);
            }
        }
    }
};
let count = 0;
boxes.forEach(box => {
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText = "O";
            turnO = false;
            
        }else{
            box.innerText = "X";
            box.classList.add("cross");
            turnO = true;
            
        }
        box.disabled = true;
        count++;
        checkWinner();
        console.log(count);
    })
});

const reset = () => {
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hiden");
};

newGameBtn.addEventListener("click", reset);
resetBtn.addEventListener("click",reset);

//For completing Animation(confilit) - source: https://confetti.js.org/more.html (read & apply)
const winningAnimation = () =>{
    const count = 200,
    defaults = {
        origin: { y: 0.7 },
    };

    function fire(particleRatio, opts) {
        confetti(
            Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio),
            })
        );
    }

    fire(0.25, {
        spread: 26,
        startVelocity: 55,
    });

    fire(0.2, {
        spread: 60,
    });

    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
    });

    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
    });

    fire(0.1, {
        spread: 120,
        startVelocity: 45,
    });
};