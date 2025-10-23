// Definición de tipos de tokens
export enum TokenType {
  KEYWORD = "KEYWORD",
  IDENTIFIER = "IDENTIFIER",
  NUMBER = "NUMBER",
  STRING = "STRING",
  OPERATOR = "OPERATOR",
  DELIMITER = "DELIMITER",
  COMMENT = "COMMENT",
}

export interface Token {
  type: TokenType
  value: string
  line: number
  column: number
}

export interface Symbol {
  name: string
  type: string
  value?: string
  line: number
}

export interface LexicalError {
  message: string
  line: number
  column: number
}

// Palabras reservadas del lenguaje
const KEYWORDS = new Set([
  "int",
  "float",
  "double",
  "char",
  "string",
  "bool",
  "void",
  "if",
  "else",
  "while",
  "for",
  "do",
  "switch",
  "case",
  "default",
  "return",
  "break",
  "continue",
  "true",
  "false",
  "null",
  "class",
  "public",
  "private",
  "protected",
  "const",
  "static",
  "new",
])

// Operadores del lenguaje
const OPERATORS = new Set([
  "+",
  "-",
  "*",
  "/",
  "%",
  "=",
  "==",
  "!=",
  "<",
  ">",
  "<=",
  ">=",
  "&&",
  "||",
  "!",
  "+=",
  "-=",
  "*=",
  "/=",
  "++",
  "--",
])

// Delimitadores
const DELIMITERS = new Set([";", ",", "(", ")", "{", "}", "[", "]"])

export function analyzeLexical(code: string): {
  tokens: Token[]
  symbols: Symbol[]
  errors: LexicalError[]
} {
  const tokens: Token[] = []
  const symbols: Symbol[] = []
  const errors: LexicalError[] = []
  const symbolMap = new Map<string, Symbol>()

  let line = 1
  let column = 1
  let i = 0

  function peek(offset = 0): string {
    return code[i + offset] || ""
  }

  function advance(): string {
    const char = code[i++]
    if (char === "\n") {
      line++
      column = 1
    } else {
      column++
    }
    return char
  }

  function skipWhitespace() {
    while (i < code.length && /\s/.test(peek())) {
      advance()
    }
  }

  function skipLineComment() {
    while (i < code.length && peek() !== "\n") {
      advance()
    }
  }

  function skipBlockComment() {
    advance() // /
    advance() // *
    while (i < code.length) {
      if (peek() === "*" && peek(1) === "/") {
        advance()
        advance()
        break
      }
      advance()
    }
  }

  function readIdentifierOrKeyword(): Token {
    const startColumn = column
    let value = ""

    while (i < code.length && /[a-zA-Z0-9_]/.test(peek())) {
      value += advance()
    }

    const type = KEYWORDS.has(value) ? TokenType.KEYWORD : TokenType.IDENTIFIER

    // Si es un identificador, agregarlo a la tabla de símbolos
    if (type === TokenType.IDENTIFIER && !symbolMap.has(value)) {
      const symbol: Symbol = {
        name: value,
        type: "variable",
        line: line,
      }
      symbolMap.set(value, symbol)
      symbols.push(symbol)
    }

    return {
      type,
      value,
      line,
      column: startColumn,
    }
  }

  function readNumber(): Token {
    const startColumn = column
    let value = ""
    let hasDecimal = false

    while (i < code.length && (/[0-9]/.test(peek()) || peek() === ".")) {
      if (peek() === ".") {
        if (hasDecimal) break
        hasDecimal = true
      }
      value += advance()
    }

    return {
      type: TokenType.NUMBER,
      value,
      line,
      column: startColumn,
    }
  }

  function readString(): Token {
    const startColumn = column
    let value = ""

    advance() // Opening quote

    while (i < code.length && peek() !== '"') {
      if (peek() === "\n") {
        errors.push({
          message: "String sin cerrar",
          line,
          column: startColumn,
        })
        break
      }
      value += advance()
    }

    if (peek() === '"') {
      advance() // Closing quote
    }

    return {
      type: TokenType.STRING,
      value: `"${value}"`,
      line,
      column: startColumn,
    }
  }

  function readOperator(): Token {
    const startColumn = column
    let value = advance()

    // Check for two-character operators
    const twoChar = value + peek()
    if (OPERATORS.has(twoChar)) {
      value = twoChar
      advance()
    }

    return {
      type: TokenType.OPERATOR,
      value,
      line,
      column: startColumn,
    }
  }

  // Main lexical analysis loop
  while (i < code.length) {
    skipWhitespace()

    if (i >= code.length) break

    const char = peek()

    // Comments
    if (char === "/" && peek(1) === "/") {
      skipLineComment()
      continue
    }

    if (char === "/" && peek(1) === "*") {
      skipBlockComment()
      continue
    }

    // Identifiers and keywords
    if (/[a-zA-Z_]/.test(char)) {
      tokens.push(readIdentifierOrKeyword())
      continue
    }

    // Numbers
    if (/[0-9]/.test(char)) {
      tokens.push(readNumber())
      continue
    }

    // Strings
    if (char === '"') {
      tokens.push(readString())
      continue
    }

    // Delimiters
    if (DELIMITERS.has(char)) {
      tokens.push({
        type: TokenType.DELIMITER,
        value: char,
        line,
        column,
      })
      advance()
      continue
    }

    // Operators
    if ("+-*/%=<>!&|".includes(char)) {
      tokens.push(readOperator())
      continue
    }

    // Unknown character
    errors.push({
      message: `Carácter no reconocido: '${char}'`,
      line,
      column,
    })
    advance()
  }

  return { tokens, symbols, errors }
}
