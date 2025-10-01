let maxNum = parseInt(prompt ('Enter Maximum Number'));

while (!maxNum) {

maxNum = parseInt(prompt ('Enter a Valid Number'));

}

const targetNum = Math.floor (Math.random () * maxNum) + 1;


let guessNum = parseInt(prompt ('Enter Exact Number'));

let attempts = 1

while (guessNum !== targetNum) {
  if (guessNum === 'q') break;
  attempts++;
  if ( parseInt(guessNum) > targetNum) {
    
    guessNum = prompt ('Too High.  Enter New Number')
  } else {
    guessNum = prompt ('Too Low.  Enter New Number');
  } if (guessNum === 'q') {
    console.log ('Ok, you are quitting!')
  }else {

  console.log ('Congrats! You Won!')

console.log (`You  got it. You had ${attempts} guesses`)}
}