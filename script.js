let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userscorepara=document.querySelector("#user-score");
let compscorepara=document.querySelector("#comp-score");

const playGame = (userchoice) => {
    console.log("user choice=", userchoice);
    const compchoice = compschoice();
    console.log("compchoice=", compchoice);

    if (userchoice === compchoice) {
        // draw
        drawGame();
    }
    else {
        let userwin = true;
        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true;
        }
        else if (userchoice === "paper") {
            userwin = compchoice === "scissor" ? false : true;
        }
        else {
            userwin = compchoice === "rock" ? false : true;

        }
        showWinner(userwin);
    }

}
const compschoice = () => {
    let opt = ["rock", "paper", "scissor"];
    let randIdx =Math.floor(Math.random()*3);
    return opt[randIdx];

}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);


    })
})

let drawGame = () => {
    console.log("DRAW!");
    msg.innerText = "DRAW! play again"
    msg.style.backgroundColor="yellow";
    msg.style.color="black";
};

let showWinner = (userwin) => {
    if (userwin) {
        console.log("YOU WIN :)");
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText = "YOU WIN :)";
        msg.style.backgroundColor="green";
        msg.style.color="black";
    }
    else {
        console.log("YOU LOST :(");
        compscore++;
        compscorepara.innerText=compscore;
        msg.innerText = "YOU LOST :(";
        msg.style.backgroundColor="red";
        msg.style.color="black";
    }
};

