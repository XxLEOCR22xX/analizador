"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2 } from "lucide-react"

interface Props {
  tokens: any[]
  errors: any[]
}

const TOKEN_COLORS: Record<string, string> = {
  KEYWORD: "bg-purple-100 text-purple-800 border-purple-200",
  IDENTIFIER: "bg-blue-100 text-blue-800 border-blue-200",
  NUMBER: "bg-green-100 text-green-800 border-green-200",
  STRING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  OPERATOR: "bg-orange-100 text-orange-800 border-orange-200",
  DELIMITER: "bg-slate-100 text-slate-800 border-slate-200",
  COMMENT: "bg-gray-100 text-gray-800 border-gray-200",
}

export function TokenTable({ tokens, errors }: Props) {
  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Tokens Identificados</h2>
          {tokens.length > 0 && (
            <Badge variant="secondary" className="gap-1">
              <CheckCircle2 className="w-3 h-3" />
              {tokens.length} tokens
            </Badge>
          )}
        </div>

        {tokens.length === 0 && errors.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <p>No hay tokens para mostrar</p>
            <p className="text-sm mt-2">Analiza código para ver los resultados</p>
          </div>
        )}

        {errors.length > 0 && (
          <div className="space-y-2">
            {errors.map((error, idx) => (
              <div key={idx} className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-900">Error Léxico</p>
                  <p className="text-sm text-red-700">
                    Línea {error.line}, Columna {error.column}: {error.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tokens.length > 0 && (
          <div className="overflow-auto max-h-[400px]">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left p-3 font-semibold text-slate-700">#</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Tipo</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Lexema</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Línea</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Columna</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tokens.map((token, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 text-slate-600">{idx + 1}</td>
                    <td className="p-3">
                      <Badge variant="outline" className={TOKEN_COLORS[token.type] || "bg-slate-100"}>
                        {token.type}
                      </Badge>
                    </td>
                    <td className="p-3 font-mono text-slate-900">{token.value}</td>
                    <td className="p-3 text-slate-600">{token.line}</td>
                    <td className="p-3 text-slate-600">{token.column}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Card>
  )
}
