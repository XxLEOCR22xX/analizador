# Analizador Léxico con FLEX

Proyecto educativo de análisis léxico implementado con FLEX (Fast Lexical Analyzer Generator) y una interfaz gráfica web moderna.

## Características

- **Especificación FLEX real** - Archivo `.l` descargable y compilable
- **Interfaz gráfica web** - Aplicación Next.js con React
- **Análisis en tiempo real** - Tokenización instantánea del código
- **Visualización del autómata** - Diagrama del AFD con estados y transiciones
- **Tabla de tokens** - Muestra tipo, lexema, línea y columna
- **Tabla de símbolos** - Registra identificadores encontrados
- **Detección de errores** - Identifica caracteres no válidos
- **Documentación completa** - Guías de uso y compilación

## Tokens Reconocidos

### KEYWORD (Palabras Reservadas)
\`\`\`
int, float, double, char, string, bool, void
if, else, while, for, do, switch, case, default
return, break, continue, true, false, null
class, public, private, protected, const, static, new
\`\`\`

### IDENTIFIER (Identificadores)
Patrón: `[a-zA-Z_][a-zA-Z0-9_]*`

Ejemplos: `variable`, `_temp`, `contador1`, `miVariable`

### NUMBER (Números)
- Enteros: `[0-9]+` → `123`, `0`, `999`
- Decimales: `[0-9]+\.[0-9]+` → `3.14`, `0.5`, `99.99`

### STRING (Cadenas)
Patrón: `"[^"]*"`

Ejemplos: `"Hola Mundo"`, `"123"`, `""`

### OPERATOR (Operadores)
- Aritméticos: `+`, `-`, `*`, `/`, `%`
- Relacionales: `==`, `!=`, `<`, `>`, `<=`, `>=`
- Lógicos: `&&`, `||`, `!`
- Asignación: `=`, `+=`, `-=`, `*=`, `/=`
- Incremento/Decremento: `++`, `--`

### DELIMITER (Delimitadores)
`;`, `,`, `(`, `)`, `{`, `}`, `[`, `]`

## Uso de la Aplicación Web

### Instalación

\`\`\`bash
# Clonar el repositorio
git clone <tu-repositorio>

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
\`\`\`

### Despliegue

\`\`\`bash
# Construir para producción
npm run build

# Ejecutar en producción
npm start
\`\`\`

## Compilación con FLEX Nativo

### Requisitos

- **FLEX** - Generador de analizadores léxicos
- **GCC** - Compilador de C

### Instalación de FLEX

**Linux (Ubuntu/Debian):**
\`\`\`bash
sudo apt-get install flex gcc
\`\`\`

**macOS:**
\`\`\`bash
brew install flex
\`\`\`

**Windows:**
- Instalar MinGW o Cygwin
- O usar WSL (Windows Subsystem for Linux)

### Pasos de Compilación

1. **Generar código C desde FLEX:**
\`\`\`bash
flex flex/lexer.l
\`\`\`

Esto genera un archivo `lex.yy.c`

2. **Compilar el código C:**
\`\`\`bash
gcc lex.yy.c -o lexer -lfl
\`\`\`

Si `-lfl` no funciona, intenta:
\`\`\`bash
gcc lex.yy.c -o lexer
\`\`\`

3. **Ejecutar el analizador:**

Desde entrada estándar:
\`\`\`bash
./lexer
\`\`\`

Desde un archivo:
\`\`\`bash
./lexer test.c
\`\`\`

### Ejemplo de Archivo de Entrada

Crea un archivo `test.c`:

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

Ejecuta:
\`\`\`bash
./lexer test.c
\`\`\`

### Salida Esperada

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

## Estructura del Proyecto

\`\`\`
.
├── app/
│   ├── page.tsx              # Página principal
│   └── globals.css           # Estilos globales
├── components/
│   ├── lexical-analyzer.tsx  # Editor y analizador
│   ├── token-table.tsx       # Tabla de tokens
│   ├── symbol-table.tsx      # Tabla de símbolos
│   ├── automata-visualization.tsx  # Visualización del autómata
│   ├── documentation.tsx     # Documentación
│   ├── flex-viewer.tsx       # Visor de código FLEX
│   └── ui/                   # Componentes UI
├── lib/
│   └── lexer.ts              # Lógica del analizador léxico
├── flex/
│   ├── lexer.l               # Especificación FLEX
│   └── README.md             # Guía de compilación FLEX
└── README.md                 # Este archivo
\`\`\`

## Tecnologías Utilizadas

- **Next.js 16** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **shadcn/ui** - Componentes UI
- **FLEX** - Generador de analizadores léxicos
- **Lucide React** - Iconos

## Autómata Finito Determinista (AFD)

El analizador léxico se basa en un AFD con los siguientes estados:

- **q0**: Estado inicial
- **q1**: Reconocimiento de identificadores/keywords
- **q2**: Reconocimiento de números enteros
- **q3**: Reconocimiento de números decimales
- **q4**: Reconocimiento de cadenas
- **q5**: Reconocimiento de operadores
- **q6**: Reconocimiento de delimitadores
- **qf**: Estado de aceptación

Ver la pestaña "Autómata" en la aplicación para visualización completa.

## Presentación del Proyecto

Para presentar este proyecto:

1. **Demostración en vivo** - Usa la aplicación web
2. **Explicación del autómata** - Muestra la pestaña "Autómata"
3. **Código FLEX** - Muestra el archivo `.l` en la pestaña "FLEX"
4. **Compilación nativa** - Demuestra la compilación con FLEX y GCC
5. **Ejemplos de análisis** - Prueba diferentes códigos

## Video Explicativo

Para el video, cubre:

1. **Introducción** - ¿Qué es un analizador léxico?
2. **Demostración** - Uso de la interfaz web
3. **Tokens** - Explicación de cada tipo de token
4. **Autómata** - Visualización y explicación del AFD
5. **FLEX** - Mostrar el archivo `.l` y su estructura
6. **Compilación** - Demostrar compilación con FLEX nativo
7. **Conclusión** - Importancia en compiladores

## Autor

Proyecto educativo para la materia de Compiladores

## Licencia

MIT
