// Find largest element in an array
#include<stdio.h>

// int main(){
//   int a[5] = {3,12,43,43,1};
//   int large = a[0];

//   for(int i =0; i<5; i++){
//     if (large < a[i]){
//       large = a[i];
//     }
//   }
//   printf("%d", large);
// }

// new code 

int main(){
  int n;
  
  printf("size of array :");
  scanf("%d", &n);

  int a[n];

  for(int i = 0; i<n; i++){
    printf("enter values %d = ", i+1);
    scanf("%d", &a[i]);
  }
  
  for(int i = 0; i<n; i++){
    printf("%d ", a[i]);
  }
}