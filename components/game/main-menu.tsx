"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MainMenuProps {
  onStartGame: () => void
  onShowInstructions: () => void
}

export function MainMenu({ onStartGame, onShowInstructions }: MainMenuProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-3xl font-bold text-primary-foreground">{"</>"}</span>
            </div>
          </div>
          <CardTitle className="text-3xl md:text-4xl font-bold">
            CodeQuiz
          </CardTitle>
          <p className="text-muted-foreground">
            Aprende programación básica jugando
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={onStartGame} 
            className="w-full text-lg py-6"
            size="lg"
          >
            Iniciar Juego
          </Button>
          <Button 
            onClick={onShowInstructions} 
            variant="outline"
            className="w-full text-lg py-6"
            size="lg"
          >
            Instrucciones
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
