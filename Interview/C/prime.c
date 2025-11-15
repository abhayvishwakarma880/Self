#include <stdio.h>

int main()
{
  int n;

  int is_prime = 1;
  printf("Enter number : ");
  scanf("%d", &n);

  if (n <= 1)
  {
    printf("%d is not prime number", n);
  }
  else
  {
    for (int i = 2; i < n; i++)
    {
      if (n % i == 0)
      {
        is_prime = 0;
        break;
      }
    }
    if (is_prime = 1)
    {
      printf("%d is prime number ", n);
    }
    else
    {
      printf("%d is not prime number", n);
    }
  }
}