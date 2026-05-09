"use client"

import { useState } from "react"
import { MainMenu } from "@/components/game/main-menu"
import { Instructions } from "@/components/game/instructions"
import { QuizGame } from "@/components/game/quiz-game"
import { GameOver } from "@/components/game/game-over"

type GameScreen = "menu" | "instructions" | "game" | "gameover"

export default function Home() {
  const [screen, setScreen] = useState<GameScreen>("menu")
  const [finalScore, setFinalScore] = useState(0)
  const [hasWon, setHasWon] = useState(false)

  const handleStartGame = () => {
    setScreen("game")
  }

  const handleShowInstructions = () => {
    setScreen("instructions")
  }

  const handleBackToMenu = () => {
    setScreen("menu")
  }

  const handleGameOver = (score: number, won: boolean) => {
    setFinalScore(score)
    setHasWon(won)
    setScreen("gameover")
  }

  const handleRestart = () => {
    setFinalScore(0)
    setHasWon(false)
    setScreen("game")
  }

  return (
    <main className="min-h-screen bg-background">
      {screen === "menu" && (
        <MainMenu 
          onStartGame={handleStartGame} 
          onShowInstructions={handleShowInstructions} 
        />
      )}
      {screen === "instructions" && (
        <Instructions onBack={handleBackToMenu} />
      )}
      {screen === "game" && (
        <QuizGame onGameOver={handleGameOver} />
      )}
      {screen === "gameover" && (
        <GameOver 
          score={finalScore} 
          won={hasWon} 
          onRestart={handleRestart} 
        />
      )}
    </main>
  )
}
