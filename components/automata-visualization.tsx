"use client"

import { Card } from "@/components/ui/card"

export function AutomataVisualization() {
  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Diagrama del Autómata Finito</h2>
          <p className="text-slate-600">
            Representación visual del autómata finito determinista (AFD) utilizado para el reconocimiento de tokens.
          </p>
        </div>

        {/* Automata Diagram */}
        <div className="bg-slate-50 rounded-lg p-8 overflow-auto">
          <svg viewBox="0 0 1200 800" className="w-full h-auto" style={{ minHeight: "500px" }}>
            {/* Definitions */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#475569" />
              </marker>
            </defs>

            {/* Estado Inicial */}
            <g>
              <circle cx="100" cy="400" r="40" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="3" />
              <text x="100" y="405" textAnchor="middle" className="text-sm font-bold" fill="#4f46e5">
                q0
              </text>
              <text x="100" y="460" textAnchor="middle" className="text-xs" fill="#64748b">
                Inicio
              </text>
            </g>

            {/* Estado: Identificador */}
            <g>
              <circle cx="350" cy="200" r="40" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
              <circle cx="350" cy="200" r="35" fill="none" stroke="#2563eb" strokeWidth="2" />
              <text x="350" y="205" textAnchor="middle" className="text-sm font-bold" fill="#2563eb">
                q1
              </text>
              <text x="350" y="260" textAnchor="middle" className="text-xs" fill="#64748b">
                Identificador
              </text>
            </g>

            {/* Estado: Número */}
            <g>
              <circle cx="350" cy="400" r="40" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
              <circle cx="350" cy="400" r="35" fill="none" stroke="#16a34a" strokeWidth="2" />
              <text x="350" y="405" textAnchor="middle" className="text-sm font-bold" fill="#16a34a">
                q2
              </text>
              <text x="350" y="460" textAnchor="middle" className="text-xs" fill="#64748b">
                Número
              </text>
            </g>

            {/* Estado: Número Decimal */}
            <g>
              <circle cx="600" cy="400" r="40" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
              <circle cx="600" cy="400" r="35" fill="none" stroke="#16a34a" strokeWidth="2" />
              <text x="600" y="405" textAnchor="middle" className="text-sm font-bold" fill="#16a34a">
                q3
              </text>
              <text x="600" y="460" textAnchor="middle" className="text-xs" fill="#64748b">
                Decimal
              </text>
            </g>

            {/* Estado: String */}
            <g>
              <circle cx="350" cy="600" r="40" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
              <circle cx="350" cy="600" r="35" fill="none" stroke="#d97706" strokeWidth="2" />
              <text x="350" y="605" textAnchor="middle" className="text-sm font-bold" fill="#d97706">
                q4
              </text>
              <text x="350" y="660" textAnchor="middle" className="text-xs" fill="#64748b">
                String
              </text>
            </g>

            {/* Estado: Operador */}
            <g>
              <circle cx="600" cy="200" r="40" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
              <circle cx="600" cy="200" r="35" fill="none" stroke="#ea580c" strokeWidth="2" />
              <text x="600" y="205" textAnchor="middle" className="text-sm font-bold" fill="#ea580c">
                q5
              </text>
              <text x="600" y="260" textAnchor="middle" className="text-xs" fill="#64748b">
                Operador
              </text>
            </g>

            {/* Estado: Delimitador */}
            <g>
              <circle cx="850" cy="400" r="40" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
              <circle cx="850" cy="400" r="35" fill="none" stroke="#475569" strokeWidth="2" />
              <text x="850" y="405" textAnchor="middle" className="text-sm font-bold" fill="#475569">
                q6
              </text>
              <text x="850" y="460" textAnchor="middle" className="text-xs" fill="#64748b">
                Delimitador
              </text>
            </g>

            {/* Transiciones */}
            {/* q0 -> q1 (letra) */}
            <line x1="130" y1="370" x2="315" y2="225" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="220" y="285" className="text-xs" fill="#475569">
              [a-zA-Z_]
            </text>

            {/* q0 -> q2 (dígito) */}
            <line x1="140" y1="400" x2="310" y2="400" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="220" y="390" className="text-xs" fill="#475569">
              [0-9]
            </text>

            {/* q0 -> q4 (comilla) */}
            <line x1="130" y1="430" x2="315" y2="575" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="220" y="515" className="text-xs" fill="#475569">
              ["]
            </text>

            {/* q0 -> q5 (operador) */}
            <line x1="135" y1="370" x2="565" y2="225" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="350" y="285" className="text-xs" fill="#475569">
              [+\-*/=&lt;&gt;]
            </text>

            {/* q0 -> q6 (delimitador) */}
            <line x1="140" y1="400" x2="810" y2="400" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="475" y="390" className="text-xs" fill="#475569">
              [;,(){}]
            </text>

            {/* q1 loop (letra/dígito) */}
            <path
              d="M 350 160 Q 350 130 380 150"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            <text x="360" y="135" className="text-xs" fill="#475569">
              [a-zA-Z0-9_]
            </text>

            {/* q2 loop (dígito) */}
            <path
              d="M 390 400 Q 420 400 400 430"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            <text x="410" y="420" className="text-xs" fill="#475569">
              [0-9]
            </text>

            {/* q2 -> q3 (punto) */}
            <line x1="390" y1="400" x2="560" y2="400" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="475" y="390" className="text-xs" fill="#475569">
              [.]
            </text>

            {/* q3 loop (dígito) */}
            <path
              d="M 640 400 Q 670 400 650 430"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            <text x="660" y="420" className="text-xs" fill="#475569">
              [0-9]
            </text>

            {/* q4 loop (cualquier carácter excepto comilla) */}
            <path
              d="M 350 560 Q 350 530 380 550"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            <text x="360" y="535" className="text-xs" fill="#475569">
              [^"]
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Estados del Autómata</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-e0e7ff border-2 border-indigo-600"></div>
                <span className="text-slate-700">q0: Estado inicial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-dbeafe border-2 border-blue-600"></div>
                <span className="text-slate-700">q1: Identificador (final)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-dcfce7 border-2 border-green-600"></div>
                <span className="text-slate-700">q2, q3: Números (final)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-fef3c7 border-2 border-amber-600"></div>
                <span className="text-slate-700">q4: String (final)</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Transiciones</h3>
            <div className="space-y-2 text-sm text-slate-700">
              <p>
                <code className="bg-slate-100 px-2 py-1 rounded">[a-zA-Z_]</code> - Letras y guión bajo
              </p>
              <p>
                <code className="bg-slate-100 px-2 py-1 rounded">[0-9]</code> - Dígitos
              </p>
              <p>
                <code className="bg-slate-100 px-2 py-1 rounded">[+\-*/=&lt;&gt;]</code> - Operadores
              </p>
              <p>
                <code className="bg-slate-100 px-2 py-1 rounded">[;,(){}]</code> - Delimitadores
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
