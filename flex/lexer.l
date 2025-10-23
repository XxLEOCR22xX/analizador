%{
/*
 * Analizador Léxico con FLEX
 * Archivo: lexer.l
 * Descripción: Especificación FLEX para análisis léxico de un lenguaje tipo C
 */

#include <stdio.h>
#include <string.h>

/* Contadores */
int line_num = 1;
int column_num = 1;

/* Función para imprimir tokens */
void print_token(const char* type, const char* value) {
    printf("%-15s %-20s Line: %d, Column: %d\n", type, value, line_num, column_num);
    column_num += strlen(value);
}

%}

/* Definiciones de patrones */
DIGIT       [0-9]
LETTER      [a-zA-Z_]
ID          {LETTER}({LETTER}|{DIGIT})*
INTEGER     {DIGIT}+
FLOAT       {DIGIT}+\.{DIGIT}+
STRING      \"[^\"]*\"
WHITESPACE  [ \t]+
NEWLINE     \n

/* Palabras reservadas */
KEYWORD     (int|float|double|char|string|bool|void|if|else|while|for|do|switch|case|default|return|break|continue|true|false|null|class|public|private|protected|const|static|new)

/* Operadores */
OPERATOR    (\+|\-|\*|\/|\%|\=|\=\=|\!\=|\<|\>|\<\=|\>\=|\&\&|\|\||\!|\+\=|\-\=|\*\=|\/\=|\+\+|\-\-)

/* Delimitadores */
DELIMITER   (;|,|$$|$$|\{|\}|\[|\])

/* Comentarios */
LINE_COMMENT    \/\/.*
BLOCK_COMMENT   \/\*([^*]|\*+[^*/])*\*+\/

%%

{KEYWORD}       { print_token("KEYWORD", yytext); }
{ID}            { print_token("IDENTIFIER", yytext); }
{INTEGER}       { print_token("NUMBER", yytext); }
{FLOAT}         { print_token("NUMBER", yytext); }
{STRING}        { print_token("STRING", yytext); }
{OPERATOR}      { print_token("OPERATOR", yytext); }
{DELIMITER}     { print_token("DELIMITER", yytext); }
{LINE_COMMENT}  { /* Ignorar comentarios de línea */ }
{BLOCK_COMMENT} { /* Ignorar comentarios de bloque */ }
{WHITESPACE}    { column_num += yyleng; }
{NEWLINE}       { line_num++; column_num = 1; }
.               { printf("ERROR: Carácter no reconocido '%s' en línea %d, columna %d\n", yytext, line_num, column_num); }

%%

int yywrap() {
    return 1;
}

int main(int argc, char** argv) {
    printf("=== ANALIZADOR LÉXICO CON FLEX ===\n\n");
    printf("%-15s %-20s %s\n", "TIPO", "LEXEMA", "POSICIÓN");
    printf("---------------------------------------------------------------\n");
    
    if (argc > 1) {
        FILE* file = fopen(argv[1], "r");
        if (!file) {
            fprintf(stderr, "Error: No se pudo abrir el archivo %s\n", argv[1]);
            return 1;
        }
        yyin = file;
    }
    
    yylex();
    
    if (argc > 1) {
        fclose(yyin);
    }
    
    printf("\n=== ANÁLISIS COMPLETADO ===\n");
    return 0;
}
