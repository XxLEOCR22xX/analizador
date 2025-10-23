"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database } from "lucide-react"

interface Props {
  symbols: any[]
}

export function SymbolTable({ symbols }: Props) {
  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Tabla de Símbolos</h2>
          {symbols.length > 0 && (
            <Badge variant="secondary" className="gap-1">
              <Database className="w-3 h-3" />
              {symbols.length} símbolos
            </Badge>
          )}
        </div>

        {symbols.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay símbolos para mostrar</p>
            <p className="text-sm mt-2">Los identificadores aparecerán aquí</p>
          </div>
        )}

        {symbols.length > 0 && (
          <div className="overflow-auto max-h-[400px]">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left p-3 font-semibold text-slate-700">Nombre</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Tipo</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Valor</th>
                  <th className="text-left p-3 font-semibold text-slate-700">Línea</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {symbols.map((symbol, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-mono text-slate-900">{symbol.name}</td>
                    <td className="p-3">
                      <Badge variant="outline" className="bg-blue-100 text-blue-800">
                        {symbol.type}
                      </Badge>
                    </td>
                    <td className="p-3 font-mono text-slate-600">{symbol.value || "-"}</td>
                    <td className="p-3 text-slate-600">{symbol.line}</td>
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
