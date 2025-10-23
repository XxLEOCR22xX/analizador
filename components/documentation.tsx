"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Documentation() {
  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Documentación del Analizador Léxico</h2>
          <p className="text-slate-600">
            Guía completa sobre el lenguaje reconocido, tokens identificados y especificación FLEX.
          </p>
        </div>

        <Tabs defaultValue="tokens" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="flex">FLEX</TabsTrigger>
            <TabsTrigger value="grammar">Gramática</TabsTrigger>
            <TabsTrigger value="examples">Ejemplos</TabsTrigger>
          </TabsList>

          <TabsContent value="tokens" className="space-y-4">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Badge className="bg-purple-600">KEYWORD</Badge>
                  Palabras Reservadas
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <code className="text-sm text-slate-700">
                    int, float, double, char, string, bool, void, if, else, while, for, return, break, continue, switch,
                    case, default, true, false, null
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Badge className="bg-blue-600">IDENTIFIER</Badge>
                  Identificadores
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg space-y-2">
                  <p className="text-sm text-slate-700">
                    <strong>Patrón:</strong> <code>[a-zA-Z_][a-zA-Z0-9_]*</code>
                  </p>
                  <p className="text-sm text-slate-700">
                    <strong>Ejemplos:</strong> <code>variable, _temp, contador1, miVariable</code>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Badge className="bg-green-600">NUMBER</Badge>
                  Números
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg space-y-2">
                  <p className="text-sm text-slate-700">
                    <strong>Enteros:</strong> <code>[0-9]+</code> → <code>123, 0, 999</code>
                  </p>
                  <p className="text-sm text-slate-700">
                    <strong>Decimales:</strong> <code>[0-9]+\.[0-9]+</code> → <code>3.14, 0.5, 99.99</code>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Badge className="bg-yellow-600">STRING</Badge>
                  Cadenas de Texto
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg space-y-2">
                  <p className="text-sm text-slate-700">
                    <strong>Patrón:</strong> <code>"[^"]*"</code>
                  </p>
                  <p className="text-sm text-slate-700">
                    <strong>Ejemplos:</strong> <code>"Hola Mundo", "123", ""</code>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Badge className="bg-orange-600">OPERATOR</Badge>
                  Operadores
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                    <div>
                      <p>
                        <strong>Aritméticos:</strong> <code>+ - * / %</code>
                      </p>
                      <p>
                        <strong>Relacionales:</strong> <code>== != &lt; &gt; &lt;= &gt;=</code>
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Lógicos:</strong> <code>&& || !</code>
                      </p>
                      <p>
                        <strong>Asignación:</strong> <code>= += -= *= /=</code>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Badge className="bg-slate-600">DELIMITER</Badge>
                  Delimitadores
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <code className="text-sm text-slate-700">
                    ; , ( ) {"{"} {"}"} [ ]
                  </code>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="flex" className="space-y-4">
            <div className="space-y-6">
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-indigo-900 mb-3">¿Qué es FLEX?</h3>
                <p className="text-sm text-indigo-800 mb-4">
                  FLEX (Fast Lexical Analyzer Generator) es una herramienta que genera analizadores léxicos en C a
                  partir de especificaciones basadas en expresiones regulares.
                </p>
                <div className="space-y-2 text-sm text-indigo-800">
                  <p>
                    <strong>Ventajas:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Generación automática de código optimizado</li>
                    <li>Sintaxis declarativa basada en patrones</li>
                    <li>Alto rendimiento en análisis léxico</li>
                    <li>Ampliamente usado en compiladores reales</li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-900">Estructura de un archivo FLEX (.l)</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">1. Sección de Definiciones</h4>
                    <div className="bg-slate-900 text-slate-100 p-3 rounded font-mono text-xs">
                      <pre>{`%{
  #include <stdio.h>
  // Código C: includes, variables, funciones
%}

DIGIT    [0-9]
LETTER   [a-zA-Z_]
ID       {LETTER}({LETTER}|{DIGIT})*`}</pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">2. Sección de Reglas</h4>
                    <div className="bg-slate-900 text-slate-100 p-3 rounded font-mono text-xs">
                      <pre>{`%%

{ID}      { printf("IDENTIFIER: %s\\n", yytext); }
{DIGIT}+  { printf("NUMBER: %s\\n", yytext); }
"+"       { printf("OPERATOR: +\\n"); }

%%`}</pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">3. Sección de Código de Usuario</h4>
                    <div className="bg-slate-900 text-slate-100 p-3 rounded font-mono text-xs">
                      <pre>{`int yywrap() { return 1; }

int main() {
    yylex();
    return 0;
}`}</pre>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg space-y-3">
                <h3 className="font-semibold text-slate-900">Variables y Funciones Importantes de FLEX</h3>
                <div className="space-y-2 text-sm text-slate-700">
                  <p>
                    <code className="bg-slate-200 px-2 py-1 rounded">yytext</code> - Contiene el lexema actual
                    reconocido
                  </p>
                  <p>
                    <code className="bg-slate-200 px-2 py-1 rounded">yyleng</code> - Longitud del lexema actual
                  </p>
                  <p>
                    <code className="bg-slate-200 px-2 py-1 rounded">yyin</code> - Archivo de entrada (por defecto
                    stdin)
                  </p>
                  <p>
                    <code className="bg-slate-200 px-2 py-1 rounded">yylex()</code> - Función principal que ejecuta el
                    análisis
                  </p>
                  <p>
                    <code className="bg-slate-200 px-2 py-1 rounded">yywrap()</code> - Se llama al final del archivo
                  </p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-semibold text-green-900 mb-3">Compilación y Ejecución</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-green-800 mb-1">Paso 1: Generar código C</p>
                    <code className="block bg-slate-900 text-slate-100 p-2 rounded text-xs">flex lexer.l</code>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-800 mb-1">Paso 2: Compilar</p>
                    <code className="block bg-slate-900 text-slate-100 p-2 rounded text-xs">
                      gcc lex.yy.c -o lexer -lfl
                    </code>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-800 mb-1">Paso 3: Ejecutar</p>
                    <code className="block bg-slate-900 text-slate-100 p-2 rounded text-xs">./lexer archivo.txt</code>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Nota:</strong> En la pestaña "FLEX" puedes descargar el archivo lexer.l completo y compilarlo
                  en tu sistema. Esta aplicación web simula el mismo comportamiento para facilitar la demostración sin
                  necesidad de instalar herramientas adicionales.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="grammar" className="space-y-4">
            <div className="space-y-4">
              <div className="bg-slate-50 p-6 rounded-lg space-y-3">
                <h3 className="font-semibold text-slate-900">Gramática Léxica (Expresiones Regulares)</h3>
                <div className="space-y-2 font-mono text-sm text-slate-700">
                  <p>
                    <strong>KEYWORD</strong> = int | float | double | char | string | if | else | while | for | return
                  </p>
                  <p>
                    <strong>IDENTIFIER</strong> = [a-zA-Z_][a-zA-Z0-9_]*
                  </p>
                  <p>
                    <strong>NUMBER</strong> = [0-9]+ | [0-9]+\.[0-9]+
                  </p>
                  <p>
                    <strong>STRING</strong> = "[^"]*"
                  </p>
                  <p>
                    <strong>OPERATOR</strong> = + | - | * | / | = | == | != | &lt; | &gt; | &lt;= | &gt;= | && | ||
                  </p>
                  <p>
                    <strong>DELIMITER</strong> = ; | , | ( | ) | {"{"} | {"}"} | [ | ]
                  </p>
                  <p>
                    <strong>WHITESPACE</strong> = [ \t\n\r]+ (ignorado)
                  </p>
                  <p>
                    <strong>COMMENT</strong> = //[^\n]* | /*([^*]|\*[^/])*\*/ (ignorado)
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg space-y-3">
                <h3 className="font-semibold text-slate-900">Reglas de Precedencia</h3>
                <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700">
                  <li>Las palabras reservadas tienen prioridad sobre identificadores</li>
                  <li>Los números decimales se reconocen antes que dos números separados</li>
                  <li>Los operadores compuestos (==, !=, &lt;=, &gt;=) se reconocen antes que simples</li>
                  <li>Los espacios en blanco y comentarios se ignoran</li>
                </ol>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="examples" className="space-y-4">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Ejemplo 1: Declaración de Variables</h3>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm">
                  <pre>{`int x = 10;
float pi = 3.14159;
string nombre = "Juan";
bool activo = true;`}</pre>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Ejemplo 2: Estructura de Control</h3>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm">
                  <pre>{`if (x > 5 && x < 20) {
  x = x + 1;
} else {
  x = 0;
}`}</pre>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Ejemplo 3: Bucle While</h3>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm">
                  <pre>{`int contador = 0;
while (contador < 10) {
  contador = contador + 1;
}`}</pre>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Ejemplo 4: Función</h3>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm">
                  <pre>{`int suma(int a, int b) {
  return a + b;
}`}</pre>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  )
}
