# def greetings (name):
#     message = name + ', welcome to Python for Everyone!'
#     return message

# print(greetings('Asabeneh'))

# def add_ten(num):
#     ten = 10
#     return num + ten
# print(add_ten(90))

# def square_number(x):
#     return x * x
# print(square_number(2))

# def area_of_circle (r):
#     PI = 3.14
#     area = PI * r ** 2
#     return area
# print(area_of_circle(10))

# def sum_of_numbers(n):
#     total = 0
#     for i in range(n+1):
#         total+=i
#     return total
# print(sum_of_numbers(10)) # 55
# print(sum_of_numbers(100)) # 5050


# def thisfunction(x):

#   if(x < 5 ):
#     print("the number is less thaan 5")
#   else:
#     print("the number is grater than 5 ")

# thisfunction(3)

x = "thisisstring"

for i in x:
  print(i)

  for i in x:
    if i == "i":
      print("i found the i")
        # print(x.find(i))
  else:
    print("i didnt find the i")
# print(x[0])

x = "hello i am learning python"

print(x.find("i"))
