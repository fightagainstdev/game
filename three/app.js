const computerChoiceDisplay = document.getElementById('computer-choice')
const userChoiceDisplay = document.getElementById('user-choice')
const resultDisplay = document.getElementById('result')
const possibleChoices = document.querySelectorAll('button')
let userChoice
let computerChoice
let result
possibleChoices.forEach(possibleChoice => possibleChoice.addEventListener('click',(e)=> {
    userChoice = e.target.id
    userChoiceDisplay.innerHTML = userChoice
    generateComputerChoice()
    getResult()
}))

function generateComputerChoice(){
    const randomNumber = Math.floor(Math.random() * 3) + 1
    if(randomNumber === 1){
        computerChoice = '石头'
    }
    if(randomNumber === 2){
        computerChoice = '剪刀'
    }
    if(randomNumber === 3){
        computerChoice = '布'
    }
    computerChoiceDisplay.innerHTML = computerChoice
}
function getResult(){
    if(computerChoice == userChoice){
        result = '平局'
    }
    if(computerChoice === '石头' && userChoice === '布'){
        result = '你赢了'
    }
    if(computerChoice === '布' && userChoice === '剪刀'){
        result = '你赢了'
    }
    if(computerChoice === '石头' && userChoice === '布'){
        result = '你赢了'
    }
    if(computerChoice === '布' && userChoice === '石头'){
        result = '你输了'
    }
    if(computerChoice === '石头' && userChoice === '剪刀'){
        result = '你输了'
    }
    if(computerChoice === '剪刀' && userChoice === '布'){
        result = '你输了'
    }
    resultDisplay.innerHTML = result
}
