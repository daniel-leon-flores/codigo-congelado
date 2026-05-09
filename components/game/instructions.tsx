"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface InstructionsProps {
  onBack: () => void
}

export function Instructions({ onBack }: InstructionsProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl font-bold text-center">
            Instrucciones
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="space-y-4 text-foreground">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                1
              </span>
              <span>Responde preguntas sobre programación básica</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                2
              </span>
              <span>Cada respuesta correcta suma <strong className="text-primary">+10 puntos</strong></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                3
              </span>
              <span>Cada error resta <strong className="text-destructive">1 vida</strong></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                4
              </span>
              <span>Tienes <strong>3 vidas</strong> para completar el juego</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                5
              </span>
              <span>Si pierdes todas las vidas, el juego termina</span>
            </li>
          </ul>
          
          <div className="pt-4">
            <Button 
              onClick={onBack} 
              variant="outline"
              className="w-full text-lg py-6"
              size="lg"
            >
              Volver al Inicio
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
