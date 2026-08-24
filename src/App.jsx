import { useState } from 'react'
import './App.css'

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function calculateResult(squares) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line }
    }
  }
  if (squares.every(Boolean)) return { winner: 'draw', line: [] }
  return null
}

function Square({ value, onClick, highlight }) {
  const markClass = value === 'X' ? 'square-x' : value === 'O' ? 'square-o' : ''
  return (
    <button
      className={`square ${markClass} ${highlight ? 'square-win' : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  )
}

function Board({ squares, onPlay, winningLine }) {
  return (
    <div className="board">
      {squares.map((value, i) => (
        <Square
          key={i}
          value={value}
          onClick={() => onPlay(i)}
          highlight={winningLine.includes(i)}
        />
      ))}
    </div>
  )
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 })

  const result = calculateResult(squares)
  const winningLine = result?.line ?? []

  function handlePlay(i) {
    if (squares[i] || result) return

    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)
    setXIsNext(!xIsNext)

    const nextResult = calculateResult(next)
    if (nextResult) {
      setScores((s) => ({ ...s, [nextResult.winner]: s[nextResult.winner] + 1 }))
    }
  }

  function handleReset() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  function handleResetScores() {
    handleReset()
    setScores({ X: 0, O: 0, draw: 0 })
  }

  let status
  if (result?.winner === 'draw') {
    status = "It's a draw!"
  } else if (result) {
    status = `Player ${result.winner} wins!`
  } else {
    status = `Player ${xIsNext ? 'X' : 'O'}'s turn`
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>

      <div className="scoreboard">
        <div className="score">
          <span className="score-label">X</span>
          <span className="score-value">{scores.X}</span>
        </div>
        <div className="score">
          <span className="score-label">Draws</span>
          <span className="score-value">{scores.draw}</span>
        </div>
        <div className="score">
          <span className="score-label">O</span>
          <span className="score-value">{scores.O}</span>
        </div>
      </div>

      <p className={`status ${result ? 'status-done' : ''}`}>{status}</p>

      <Board squares={squares} onPlay={handlePlay} winningLine={winningLine} />

      <div className="controls">
        <button className="btn" onClick={handleReset}>New Round</button>
        <button className="btn btn-secondary" onClick={handleResetScores}>Reset Scores</button>
      </div>
    </div>
  )
}
