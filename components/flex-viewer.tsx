"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, FileCode, BookOpen } from "lucide-react"

const FLEX_CODE = `%{
/*
 * Analizador Léxico con FLEX
 * Archivo: lexer.l
 */

#include <stdio.h>
#include <string.h>

int line_num = 1;
int column_num = 1;

void print_token(const char* type, const char* value) {
    printf("%-15s %-20s Line: %d, Column: %d\\n", 
           type, value, line_num, column_num);
    column_num += strlen(value);
}

%}

DIGIT       [0-9]
LETTER      [a-zA-Z_]
ID          {LETTER}({LETTER}|{DIGIT})*
INTEGER     {DIGIT}+
FLOAT       {DIGIT}+\\.{DIGIT}+
STRING      \\"[^\\"]*\\"

KEYWORD     (int|float|if|else|while|for|return)
OPERATOR    (\\+|\\-|\\*|\\/|\\=|\\=\\=|\\<|\\>)
DELIMITER   (;|,|\$$|\$$|\\{|\\}|\\[|\\])

%%

{KEYWORD}       { print_token("KEYWORD", yytext); }
{ID}            { print_token("IDENTIFIER", yytext); }
{INTEGER}       { print_token("NUMBER", yytext); }
{FLOAT}         { print_token("NUMBER", yytext); }
{STRING}        { print_token("STRING", yytext); }
{OPERATOR}      { print_token("OPERATOR", yytext); }
{DELIMITER}     { print_token("DELIMITER", yytext); }
[ \\t]+         { column_num += yyleng; }
\\n             { line_num++; column_num = 1; }
.               { printf("ERROR: '%s'\\n", yytext); }

%%

int yywrap() { return 1; }

int main(int argc, char** argv) {
    printf("=== ANALIZADOR LÉXICO ===\\n\\n");
    
    if (argc > 1) {
        FILE* file = fopen(argv[1], "r");
        if (!file) {
            fprintf(stderr, "Error al abrir %s\\n", argv[1]);
            return 1;
        }
        yyin = file;
    }
    
    yylex();
    
    if (argc > 1) fclose(yyin);
    
    return 0;
}`

const COMPILATION_GUIDE = `# Guía de Compilación FLEX

## Paso 1: Generar código C
\`\`\`bash
flex lexer.l
\`\`\`

## Paso 2: Compilar
\`\`\`bash
gcc lex.yy.c -o lexer -lfl
\`\`\`

## Paso 3: Ejecutar
\`\`\`bash
./lexer archivo.txt
\`\`\`

## Instalación de FLEX

**Linux:**
\`\`\`bash
sudo apt-get install flex gcc
\`\`\`

**macOS:**
\`\`\`bash
brew install flex
\`\`\`

**Windows:**
- Usar WSL o MinGW
- Instalar desde: http://gnuwin32.sourceforge.net/packages/flex.htm`

export function FlexViewer() {
  const handleDownload = () => {
    const blob = new Blob([FLEX_CODE], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "lexer.l"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileCode className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl font-bold text-slate-900">Especificación FLEX</h2>
          </div>
          <Button onClick={handleDownload} className="gap-2 bg-indigo-600 hover:bg-indigo-700">
            <Download className="w-4 h-4" />
            Descargar lexer.l
          </Button>
        </div>

        <Tabs defaultValue="flex" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="flex">Código FLEX</TabsTrigger>
            <TabsTrigger value="guide">Guía de Compilación</TabsTrigger>
          </TabsList>

          <TabsContent value="flex">
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-slate-100 font-mono">
                <code>{FLEX_CODE}</code>
              </pre>
            </div>
          </TabsContent>

          <TabsContent value="guide">
            <div className="bg-slate-50 rounded-lg p-6 space-y-4">
              <div className="prose prose-slate max-w-none">
                <h3 className="text-lg font-bold text-slate-900">Compilación y Uso</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold text-slate-900">Paso 1: Generar código C</h4>
                    <code className="block bg-slate-900 text-slate-100 p-2 rounded mt-2">flex lexer.l</code>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Paso 2: Compilar</h4>
                    <code className="block bg-slate-900 text-slate-100 p-2 rounded mt-2">
                      gcc lex.yy.c -o lexer -lfl
                    </code>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Paso 3: Ejecutar</h4>
                    <code className="block bg-slate-900 text-slate-100 p-2 rounded mt-2">./lexer archivo.txt</code>
                  </div>
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-slate-900">Instalación de FLEX</h4>
                    <div className="space-y-2 mt-2">
                      <div>
                        <p className="font-medium">Linux:</p>
                        <code className="block bg-slate-900 text-slate-100 p-2 rounded mt-1">
                          sudo apt-get install flex gcc
                        </code>
                      </div>
                      <div>
                        <p className="font-medium">macOS:</p>
                        <code className="block bg-slate-900 text-slate-100 p-2 rounded mt-1">brew install flex</code>
                      </div>
                      <div>
                        <p className="font-medium">Windows:</p>
                        <p className="text-slate-600 mt-1">Usar WSL o MinGW</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex gap-3">
            <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-blue-900">Nota Importante</p>
              <p className="text-sm text-blue-800">
                Este archivo .l es la especificación real de FLEX. Puedes descargarlo, compilarlo con flex y gcc, y
                ejecutarlo en tu sistema. La aplicación web simula el mismo comportamiento para facilitar la
                demostración.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
