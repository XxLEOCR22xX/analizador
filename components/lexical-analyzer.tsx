"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Play, Trash2, FileCode } from "lucide-react"
import { analyzeLexical } from "@/lib/lexer"

interface Props {
  onAnalyze: (tokens: any[], symbols: any[], errors: any[]) => void
}

const EXAMPLE_CODE = `int main() {
  int x = 10;
  float y = 3.14;
  string name = "Compilador";
  
  if (x > 5) {
    x = x + 1;
  }
  
  while (y < 10.5) {
    y = y * 2;
  }
  
  return 0;
}`

export function LexicalAnalyzer({ onAnalyze }: Props) {
  const [code, setCode] = useState(EXAMPLE_CODE)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      const result = analyzeLexical(code)
      onAnalyze(result.tokens, result.symbols, result.errors)
      setIsAnalyzing(false)
    }, 300)
  }

  const handleClear = () => {
    setCode("")
    onAnalyze([], [], [])
  }

  const handleLoadExample = () => {
    setCode(EXAMPLE_CODE)
  }

  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Editor de Código</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleLoadExample} className="gap-2 bg-transparent">
              <FileCode className="w-4 h-4" />
              Ejemplo
            </Button>
            <Button variant="outline" size="sm" onClick={handleClear} className="gap-2 bg-transparent">
              <Trash2 className="w-4 h-4" />
              Limpiar
            </Button>
          </div>
        </div>

        <Textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Escribe tu código aquí..."
          className="font-mono text-sm min-h-[300px] bg-slate-50 border-slate-200"
        />

        <Button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !code.trim()}
          className="w-full gap-2 bg-indigo-600 hover:bg-indigo-700"
          size="lg"
        >
          <Play className="w-5 h-5" />
          {isAnalyzing ? "Analizando..." : "Analizar Código"}
        </Button>
      </div>
    </Card>
  )
}
