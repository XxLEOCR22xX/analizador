# Compilación y Uso de FLEX

## ¿Qué es FLEX?

FLEX (Fast Lexical Analyzer Generator) es una herramienta que genera analizadores léxicos en C a partir de especificaciones basadas en expresiones regulares.

## Requisitos

Para compilar el archivo FLEX necesitas:

- **FLEX** instalado en tu sistema
- **GCC** o cualquier compilador de C

### Instalación en diferentes sistemas:

**Linux (Ubuntu/Debian):**
\`\`\`bash
sudo apt-get install flex
sudo apt-get install gcc
\`\`\`

**macOS:**
\`\`\`bash
brew install flex
\`\`\`

**Windows:**
- Instalar MinGW o Cygwin
- O usar WSL (Windows Subsystem for Linux)

## Compilación

### Paso 1: Generar el código C desde FLEX

\`\`\`bash
flex lexer.l
\`\`\`

Este comando genera un archivo `lex.yy.c` con el código del analizador léxico.

### Paso 2: Compilar el código C

\`\`\`bash
gcc lex.yy.c -o lexer -lfl
\`\`\`

Si `-lfl` no funciona, intenta:
\`\`\`bash
gcc lex.yy.c -o lexer
\`\`\`

## Uso

### Analizar desde entrada estándar:

\`\`\`bash
./lexer
\`\`\`

Luego escribe tu código y presiona Ctrl+D (Linux/Mac) o Ctrl+Z (Windows) para terminar.

### Analizar desde un archivo:

\`\`\`bash
./lexer input.txt
\`\`\`

## Ejemplo de Archivo de Entrada

Crea un archivo `test.c` con el siguiente contenido:

\`\`\`c
int main() {
    int x = 10;
    float y = 3.14;
    string name = "Compilador";
    
    if (x > 5) {
        x = x + 1;
    }
    
    return 0;
}
\`\`\`

Luego ejecuta:

\`\`\`bash
./lexer test.c
\`\`\`

## Salida Esperada

\`\`\`
=== ANALIZADOR LÉXICO CON FLEX ===

TIPO            LEXEMA               POSICIÓN
---------------------------------------------------------------
KEYWORD         int                  Line: 1, Column: 1
IDENTIFIER      main                 Line: 1, Column: 5
DELIMITER       (                    Line: 1, Column: 9
DELIMITER       )                    Line: 1, Column: 10
DELIMITER       {                    Line: 1, Column: 12
KEYWORD         int                  Line: 2, Column: 5
IDENTIFIER      x                    Line: 2, Column: 9
OPERATOR        =                    Line: 2, Column: 11
NUMBER          10                   Line: 2, Column: 13
DELIMITER       ;                    Line: 2, Column: 15
...
\`\`\`

## Estructura del Archivo .l

Un archivo FLEX tiene tres secciones separadas por `%%`:

### 1. Sección de Definiciones
\`\`\`c
%{
    // Código C (includes, variables, funciones)
%}
\`\`\`

### 2. Sección de Reglas
\`\`\`
PATRON    { acción en C }
\`\`\`

### 3. Sección de Código de Usuario
\`\`\`c
int main() {
    // Código principal
}
\`\`\`

## Patrones Comunes en FLEX

| Patrón | Descripción |
|--------|-------------|
| `[0-9]+` | Uno o más dígitos |
| `[a-zA-Z_][a-zA-Z0-9_]*` | Identificador |
| `\"[^\"]*\"` | Cadena entre comillas |
| `\/\/.*` | Comentario de línea |
| `\/\*([^*]|\*+[^*/])*\*+\/` | Comentario de bloque |

## Variables Especiales de FLEX

- `yytext`: Contiene el lexema actual
- `yyleng`: Longitud del lexema
- `yyin`: Archivo de entrada (por defecto stdin)
- `yylineno`: Número de línea actual (con opción %option yylineno)

## Funciones Importantes

- `yylex()`: Función principal que ejecuta el análisis
- `yywrap()`: Se llama al final del archivo (retorna 1 para terminar)

## Integración con la Aplicación Web

La aplicación web incluye:
1. **Visualización del archivo .l**: Puedes ver y editar la especificación FLEX
2. **Intérprete JavaScript**: Simula el comportamiento de FLEX en el navegador
3. **Documentación completa**: Guías de compilación y uso

## Recursos Adicionales

- [Manual oficial de FLEX](https://github.com/westes/flex)
- [Tutorial de FLEX y Bison](https://aquamentus.com/flex_bison.html)
- [Documentación GNU FLEX](https://www.gnu.org/software/flex/manual/)
