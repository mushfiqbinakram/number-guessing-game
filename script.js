//Number guessing game

let minimum=window.prompt("Enter the minimum value")
minimum=Number(minimum)
let maximum=window.prompt("Enter the Maximum Value")
maximum=Number(maximum)
const answer=Math.floor(Math.random()*(maximum-minimum+1))+minimum

let attempts=0;
let guess;
let running=true;

while(running){
    guess=window.prompt(`Guess a number between ${minimum} and ${maximum}`)
    guess=Number(guess)
    if(isNaN(guess)){
        window.alert(`Guess a number`)
    } else if(guess<minimum||guess>maximum){
        window.alert(`Guess a number between ${minimum} & ${maximum}`)
    }
    else{
        attempts++
        if(guess<answer){
            window.alert(`too low try again`)
        }else if(guess>answer){
            window.alert("Too high! try again")
        }else{
            window.alert(`Correct! The answer is${answer} It took you ${attempts} attempts......`)
            running=false
        }
    }
}