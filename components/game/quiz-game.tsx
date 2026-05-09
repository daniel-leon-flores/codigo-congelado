"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { questions } from "@/lib/questions"

interface QuizGameProps {
  onGameOver: (score: number, won: boolean) => void
}

const INITIAL_LIVES = 3
const POINTS_PER_CORRECT = 10

export function QuizGame({ onGameOver }: QuizGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(INITIAL_LIVES)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer

  const handleAnswer = (answerIndex: number) => {
    if (showResult) return
    
    setSelectedAnswer(answerIndex)
    setShowResult(true)

    const correct = answerIndex === question.correctAnswer

    if (correct) {
      setScore(prev => prev + POINTS_PER_CORRECT)
    } else {
      const newLives = lives - 1
      setLives(newLives)
      
      if (newLives <= 0) {
        setTimeout(() => {
          onGameOver(score, false)
        }, 1500)
        return
      }
    }
  }

  const handleNext = () => {
    if (currentQuestion >= questions.length - 1) {
      onGameOver(score + (isCorrect ? POINTS_PER_CORRECT : 0), true)
      return
    }

    setCurrentQuestion(prev => prev + 1)
    setSelectedAnswer(null)
    setShowResult(false)
  }

  const getButtonVariant = (index: number) => {
    if (!showResult) return "outline"
    if (index === question.correctAnswer) return "default"
    if (index === selectedAnswer) return "destructive"
    return "outline"
  }

  const getButtonClassName = (index: number) => {
    if (!showResult) return ""
    if (index === question.correctAnswer) return "bg-success text-success-foreground hover:bg-success/90"
    return ""
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="space-y-4">
          {/* Status Bar */}
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Vidas:</span>
              <span className="flex gap-1">
                {Array.from({ length: INITIAL_LIVES }).map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${i < lives ? "text-destructive" : "text-muted-foreground/30"}`}
                  >
                    ♥
                  </span>
                ))}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Puntos:</span>
              <span className="font-bold text-primary">{score}</span>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Pregunta {currentQuestion + 1} de {questions.length}</span>
              <span className="text-xs bg-secondary px-2 py-1 rounded-full">{question.topic}</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <CardTitle className="text-lg md:text-xl leading-relaxed">
            {question.question}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              onClick={() => handleAnswer(index)}
              variant={getButtonVariant(index)}
              className={`w-full justify-start text-left h-auto py-4 px-4 ${getButtonClassName(index)}`}
              disabled={showResult && index !== selectedAnswer && index !== question.correctAnswer}
            >
              <span className="flex items-center gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-wrap">{option}</span>
              </span>
            </Button>
          ))}

          {showResult && lives > 0 && (
            <div className="pt-4 space-y-3">
              <p className={`text-center font-medium ${isCorrect ? "text-success" : "text-destructive"}`}>
                {isCorrect ? "¡Correcto! +10 puntos" : "Incorrecto. -1 vida"}
              </p>
              <Button 
                onClick={handleNext}
                className="w-full"
                size="lg"
              >
                {currentQuestion >= questions.length - 1 ? "Ver Resultado" : "Siguiente Pregunta"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
