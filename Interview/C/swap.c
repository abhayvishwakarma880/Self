// Swap two numbers without using a third variable

#include<stdio.h>
int main(){
  int a = 2;
  int b = 5;
  // int c = a;
  // a = b;
  // b = c;
  a = a +b;
  b = a -b;
  a = a-b;
  printf("a is %d\n", a);
  printf("b is %d", b);
  return 0;
}