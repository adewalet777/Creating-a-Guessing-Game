

const targetNumber = 6;
let userGuess1 = 3;
let userGuess2 = 6;
let userGuess3 = 9;
let guesses = [userGuess1, userGuess2, userGuess3];
const guessesList = document.getElementById('guesses');

function checkGuess(guess, index) {
    const guessResult = document.createElement('li');
    guessResult.textContent = `Guess #${index + 1}: ${guess}`;

    if (guess < targetNumber) {
        guessResult.textContent += ` - too low!`;
        guessResult.classList.add('incorrect');
    } else if (guess === targetNumber) {
        guessResult.textContent += ` - correct!`;
        guessResult.classList.add('correct');
    } else {
        guessResult.textContent += ` - too high!`;
        guessResult.classList.add('incorrect');
    }

    guessesList.appendChild(guessResult);
}

guesses.forEach((guess, index) => {
    checkGuess(guess, index);
});