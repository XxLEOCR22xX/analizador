"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LexicalAnalyzer } from "@/components/lexical-analyzer"
import { AutomataVisualization } from "@/components/automata-visualization"
import { Documentation } from "@/components/documentation"
import { TokenTable } from "@/components/token-table"
import { SymbolTable } from "@/components/symbol-table"
import { FlexViewer } from "@/components/flex-viewer"
import { Code2, BookOpen, Network, FileCode } from "lucide-react"

export default function Home() {
  const [tokens, setTokens] = useState<any[]>([])
  const [symbols, setSymbols] = useState<any[]>([])
  const [errors, setErrors] = useState<any[]>([])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Code2 className="w-12 h-12 text-indigo-600" />
            <h1 className="text-4xl font-bold text-slate-900">Analizador Léxico con FLEX</h1>
          </div>
         git
        </div>

        {/* Main Content */}
        <Tabs defaultValue="analyzer" className="space-y-6">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4 bg-white shadow-sm">
            <TabsTrigger value="analyzer" className="gap-2">
              <Code2 className="w-4 h-4" />
              Analizador
            </TabsTrigger>
            <TabsTrigger value="flex" className="gap-2">
              <FileCode className="w-4 h-4" />
              FLEX
            </TabsTrigger>
            <TabsTrigger value="automata" className="gap-2">
              <Network className="w-4 h-4" />
              Autómata
            </TabsTrigger>
            <TabsTrigger value="docs" className="gap-2">
              <BookOpen className="w-4 h-4" />
              Docs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analyzer" className="space-y-6">
            <LexicalAnalyzer
              onAnalyze={(t, s, e) => {
                setTokens(t)
                setSymbols(s)
                setErrors(e)
              }}
            />

            <div className="grid md:grid-cols-2 gap-6">
              <TokenTable tokens={tokens} errors={errors} />
              <SymbolTable symbols={symbols} />
            </div>
          </TabsContent>

          <TabsContent value="flex">
            <FlexViewer />
          </TabsContent>

          <TabsContent value="automata">
            <AutomataVisualization />
          </TabsContent>

          <TabsContent value="docs">
            <Documentation />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-slate-500">
          <p>Proyecto Educativo - Análisis Léxico con FLEX y Compiladores</p>
        </div>
      </div>
    </div>
  )
}
