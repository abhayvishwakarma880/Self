#include <stdio.h>
#include <ctype.h>
#include <string.h>

int main() {
    char str[100];
    int alphabets = 0, vowels = 0, consonants = 0, digits = 0, special = 0, words = 0;
    int in_word = 0;
    size_t len, i;

    printf("Enter a string (max 99 characters): ");
    fgets(str, sizeof(str), stdin);

    len = strlen(str);
    if (len > 0 && str[len-1] == '\n') {
        str[len-1] = '\0';
        len--;
    }

    for (i = 0; i < len; i++) {
        char c = str[i];
        if (isalpha((unsigned char)c)) {
            alphabets++;
            char lower_c = tolower(c);
            if (lower_c == 'a' || lower_c == 'e' || lower_c == 'i' || lower_c == 'o' || lower_c == 'u') {
                vowels++;
            }
        } else if (isdigit((unsigned char)c)) {
            digits++;
        } else if (isspace((unsigned char)c)) {
            // Handled in word count logic
        } else {
            special++;
        }

        if (isspace((unsigned char)c)) {
            in_word = 0;
        } else {
            if (!in_word) {
                words++;
                in_word = 1;
            }
        }
    }

    consonants = alphabets - vowels;

    printf("a) Number of Characters: %zu\n", len);
    printf("b) Number of Alphabets: %d\n", alphabets);
    printf("c) Number of Vowels: %d\n", vowels);
    printf("d) Number of Consonants: %d\n", consonants);
    printf("e) Number of Digits: %d\n", digits);
    printf("f) Number of Words: %d\n", words);
    printf("g) Number of Special Symbols: %d\n", special);

    return 0;
}