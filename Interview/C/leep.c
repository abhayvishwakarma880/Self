// check leep year
#include<stdio.h>

int main(){
  int year;

  printf("Enter year : ");
  scanf("%d",&year);

  if(year%100==0){
    if(year%400==0){
      printf("%d is leep year", year);
    }
    else{
      printf("%d is not leep year", year);
    }
  }
  else if(year%4==0){
    printf("%d is leep year", year);
  }
  else{
    printf("%d is not leep year", year);
  }
}