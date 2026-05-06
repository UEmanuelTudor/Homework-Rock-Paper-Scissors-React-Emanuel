/* Importing necesary libraries and components */
import { FaHandPaper, FaHandRock, FaHandScissors } from 'react-icons/fa'
import { useState } from 'react'
import './App.css'

function App() {
  /* Options array with name, label and icon for each option */
  const options = [
    { name: 'rock', label: 'Rock', icon: FaHandRock },
    { name: 'paper', label: 'Paper', icon: FaHandPaper },
    { name: 'scissors', label: 'Scissors', icon: FaHandScissors }
  ]

  /* State to store the player's option, initialized as null */
  const [playerOption, setPlayerOption] = useState<(typeof options)[number] | null>(null)
  const PlayerIcon = playerOption?.icon

  /* State to store the computer's option, initialized as null */
  const [computerOption, setComputerOption] = useState<(typeof options)[number] | null>(null)
  const ComputerIcon = computerOption?.icon

  /* Function to handle the player's and computer option selection */
  function handlePlayerOption(option: (typeof options)[number]) {
    const randomId = Math.floor(Math.random() * options.length)
    const randomComputerOption = options[randomId]
    setPlayerOption(option)
    setComputerOption(randomComputerOption)
  }

  /* Function to determine the result status of the game based on the player's and computer's options */
  function getResultStatus() {
    if (!playerOption || !computerOption) {
      return 'idle'
    }

    if (playerOption.name === computerOption.name) {
      return 'draw'
    }

    if (
      (playerOption.name === 'rock' && computerOption.name === 'scissors') ||
      (playerOption.name === 'paper' && computerOption.name === 'rock') ||
      (playerOption.name === 'scissors' && computerOption.name === 'paper')
    ) {
      return 'win'
    }
    return 'lose'
  }
  /* Function to generate a message based on the player's and computer's options and the result of the game */
  function getGameMessage() {
    if (!playerOption || !computerOption) {
      return 'Start the game!'
    }

    if (playerOption.name === computerOption.name) {
      return `It's a draw! You both chose ${playerOption.label}.`
    }

    if (playerOption.name === 'rock' && computerOption.name === 'scissors') {
      return 'Congratulations, you won! Rock beats scissors!'
    }

    if (playerOption.name === 'paper' && computerOption.name === 'rock') {
      return 'Congratulations, you won! Paper beats rock!'
    }

    if (playerOption.name === 'scissors' && computerOption.name === 'paper') {
      return 'Congratulations, you won! Scissors beat paper!'
    }

    if (playerOption.name === 'rock' && computerOption.name === 'paper') {
      return 'Sorry, the computer won! Paper beats rock!'
    }

    if (playerOption.name === 'paper' && computerOption.name === 'scissors') {
      return 'Sorry, the computer won! Scissors beat paper!'
    }

    return 'Sorry, the computer won! Rock beats scissors!'
  }


  const resultStatus = getResultStatus()


  return (
    <>
      <main className="game-rps">
        <h1>Homework Rock-Paper-Scissors-React-Emanuel</h1>
        <p className="option-message"> Choose your option:</p>

        <div className="options">
          {options.map((option) => {
            const Icon = option.icon

            return (
              <button key={option.name} type="button" className="option-button" onClick={() => {
                handlePlayerOption(option)
              }}>
                <Icon />
                <span>{option.label}</span>
              </button>
            )
          })}
        </div>

        <section className={`result-panel result-panel-${resultStatus}`}>
          <p>Your choice: {playerOption?.label || 'Not choose yet'} {PlayerIcon && <PlayerIcon />}</p>
          <p>Computer's choice: {computerOption?.label || 'Not choose yet'} {ComputerIcon && <ComputerIcon />}</p>
          <p className="result-message">Message: {getGameMessage()}</p>
        </section>
      </main>
    </>
  )
}

export default App
