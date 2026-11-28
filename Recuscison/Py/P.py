def printNumber(Lrange,Urange):
    # base case
    if Lrange > Urange:
        return 

    print(Lrange)
    printNumber(Lrange+1,Urange)

printNumber(1,5)



def printNumber(Lrange,Urange):
   
    # base case
    if Lrange > Urange:
        return 

   
    printNumber(Lrange+1,Urange)
    print(Lrange)

printNumber(1,5)


def sumArrray(arr):
    total=0
    for num in arr:
        total+=num
    return total
print(sumArrray([1,2,3,4,5]))


def Recursive(arr):
    # base case
    if not arr:
        return 0

    return arr[0] +Recursive(arr[1:])
print(Recursive([1,2,3,4,5,6]))



# hello string reverse krna hai isko in recursion
def reverse(s):
    reverse=""

    for char in s:
        reverse=char+reverse

    return reverse
print(reverse('hello'))


# in recursion now 
def recursivestring(d):
    if len(d)<=1:
        return d

    return recursivestring(d[1:])+ d[0]
print(recursivestring('res'))


# Factorial
def fact(arr):
    result=1
    # base case 
    if arr==0 or arr==1:
        return 1

    return arr*fact(arr-1)

print(fact(4))