let user=0;
let comp=0;

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscore = document.querySelector("#user");
const compscore = document.querySelector("#comp");

const compchoice = () => {
    const computer = ["Rock", "Paper", "Scissors"];
    const idx = Math.floor(Math.random() * 3);
    return computer[idx];
}

const draw = () =>{
    msg.innerText = "Game was Draw!";
    msg.style.backgroundColor = "Grey";
}

const showWinner = (userwin) => {
    if(userwin){
        msg.innerText = "You Win!";
        msg.style.backgroundColor = "Green";
        user++;
        userscore.innerText = user;
    }
    else {
        msg.innerText = "You Lost!";
        msg.style.backgroundColor = "Red";
        comp++;
        compscore.innerText = comp;
    }
}

choices.forEach((choice) => {
    choice.addEventListener(("click"), () =>{
        let userchoice = choice.getAttribute("Id");
        const com = compchoice();
        console.log("user :",userchoice);
        console.log("Computer : ",com);

        if(userchoice === com){
            draw();
        }

        else{
            let userwin = true;
            if(userchoice === "Rock"){
                //paper scisoor
                userwin = com === "Paper" ? false : true;
            }

            else if(userchoice === "Paper"){
                //rock scisosr
                userwin = com === "Scissors"? false : true;
            }

            else{
                //paper rock
                userwin = com === "Rock"? false : true;
            }

            showWinner(userwin);
        }
    })
});
