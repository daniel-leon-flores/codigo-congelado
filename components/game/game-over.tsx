"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { questions } from "@/lib/questions"

interface GameOverProps {
  score: number
  won: boolean
  onRestart: () => void
}

export function GameOver({ score, won, onRestart }: GameOverProps) {
  const maxScore = questions.length * 10
  const percentage = Math.round((score / maxScore) * 100)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center ${won ? "bg-success" : "bg-destructive"}`}>
              <span className="text-4xl">
                {won ? "🏆" : "💔"}
              </span>
            </div>
          </div>
          <CardTitle className="text-2xl md:text-3xl font-bold">
            {won ? "¡Felicitaciones!" : "Juego Terminado"}
          </CardTitle>
          <p className="text-muted-foreground">
            {won 
              ? "Has completado todas las preguntas" 
              : "Has perdido todas tus vidas"}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="bg-secondary rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Puntuación Final</p>
              <p className="text-4xl font-bold text-primary">{score}</p>
              <p className="text-muted-foreground text-sm mt-1">de {maxScore} puntos posibles</p>
            </div>
            
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{percentage}%</p>
                <p className="text-xs text-muted-foreground">Aciertos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{score / 10}</p>
                <p className="text-xs text-muted-foreground">Correctas</p>
              </div>
            </div>
          </div>

          <Button 
            onClick={onRestart}
            className="w-full text-lg py-6"
            size="lg"
          >
            Jugar de Nuevo
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
