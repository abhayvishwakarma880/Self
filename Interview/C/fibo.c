// Print Fibonacci series up to n terms

#include<stdio.h>

int main(){
  int n;
  int a=0;
  int b=1;
  int next;

  printf("enter number");
  scanf("%d", &n);

  printf("fibonaccy series = ");
  
  for(int i = 1; i<=n; i++){
    printf("%d", a);
    next = a+b;
    a = b;
    b = next;
  }
}