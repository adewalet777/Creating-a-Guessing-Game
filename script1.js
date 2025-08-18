let targetNumber = Math.floor(Math.random() * 10) + 1;
const guessList = document.getElementById('guess-list');
const resultElement = document.getElementById('result');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

submitButton.addEventListener('click', checkGuesses);
resetButton.addEventListener('click', resetGame);

function checkGuesses() {
    const guess1 = parseInt(document.getElementById('guess1').value);
    const guess2 = parseInt(document.getElementById('guess2').value);
    const guess3 = parseInt(document.getElementById('guess3').value);
    const guesses = [guess1, guess2, guess3];

    guesses.forEach((guess, index) => {
        const guessResult = document.createElement('li');
        guessResult.textContent = `Guess ${index + 1}: ${guess}`;

        if (guess === targetNumber) {
            guessResult.style.color = 'green';
            resultElement.textContent = ` Congratulations! You won! The target number was ${targetNumber}.`;
            resultElement.style.color = 'green';
            disableInputs();
        } else if (index === 2) {
            resultElement.textContent = `Game over! The target number was ${targetNumber}.`;
            resultElement.style.color = 'red';
            disableInputs();
        }

        if (guess < targetNumber) {
            guessResult.textContent += ' (too low)';
            guessResult.style.color = 'blue';
        } else if (guess > targetNumber) {
            guessResult.textContent += ' (too high)';
            guessResult.style.color = 'red';
        }

        guessList.appendChild(guessResult);
    });
}

function resetGame() {
    targetNumber = Math.floor(Math.random() *  10) + 1;
    guessList.innerHTML = '';
    resultElement.textContent = '';
    resultElement.style.color = '#4CAF50';
    enableInputs();
    document.getElementById('guess1').value = '';
    document.getElementById('guess2').value = '';
    document.getElementById('guess3').value = '';
}

function disableInputs() {
    document.getElementById('guess1').disabled = true;
    document.getElementById('guess2').disabled = true;
    document.getElementById('guess3').disabled = true;
    submitButton.disabled = true;
}

function enableInputs() {
    document.getElementById('guess1').disabled = false;
    document.getElementById('guess2').disabled = false;
    document.getElementById('guess3').disabled = false;
    submitButton.disabled = false;
}

enableInputs(); // Call enableInputs to enable the inputs initially
// No need to call disableInputs initially as it will be called when the game ends