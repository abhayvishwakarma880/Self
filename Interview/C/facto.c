// Find factorial of a number using loop

#include<stdio.h>

int main(){
  int n;
  printf("Enter number : ");
  scanf("%d", &n);
  int facto = 1;
  for(int i =1; i <=n; i++){
    facto = facto*i;
  }
  printf("Factorial is %d", facto);
  return 0;
}