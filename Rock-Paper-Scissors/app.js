let userScore = 0;
let compScore = 0;

// sab choices select karke un sab pe event listener lagao
const choices = document.querySelectorAll(".choice");
const msg =  document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara =  document.querySelector("#comp-score")

const genCompChoice = ()=>{
const options = ["rock", "paper","scissors"];// array where we generate random num using math. random  and generate user choice
 const randIdx = Math.floor(Math.random()*3);
 return options[randIdx];
    //roc, paper, scissore
}

const drawGame = ()=>{
      msg.innerText = "Game was Draw. Play Again.";
      msg.style.backgroundColor = "#081b31";
}

const showWinner =(userWin, userChoice, compChoice)=>{
if(userWin){
   userScore++;
   userScorePara.innerText = userScore;
    msg.innerText = `You Win!  Your ${userChoice} beats ${compChoice}`; //template literels
    msg.style.backgroundColor = "green";
}else{
     compScore++;
   compScorePara.innerText = compScore;
       msg.innerText =  `You lost.${compChoice} beats  Your  ${userChoice}`;
        msg.style.backgroundColor = "red";
}
}

const playGame = (userChoice)=>{
//generate computer choice
const compChoice = genCompChoice();

if (userChoice === compChoice){
 
    //Draw game
    drawGame();
}else{
    let userWin = true;
    if(userChoice === "rock"){
        //scissors, paper
        userWin = compChoice === "paper" ? false : true; //agr  comp ki choice paper thi to user jeet jayga wrna har jayga
    }else if(userChoice === "paper"){
        // rock, scissors
        userWin = compChoice === "scissors" ? false : true;
    }else{
        // rock, paper
        userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);

    }
}


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

 