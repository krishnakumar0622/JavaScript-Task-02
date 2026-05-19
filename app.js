





//-------------JavaScript Task -02-----------------------------------



// 1. Create a variable and store your favorite food.

let favFood = "Biryani";
console.log(favFood);

// 2. Create a variable and store your mobile number.
let mobileNumber = 9486789352;
console.log(mobileNumber);

// 3. Create a boolean variable with false value.
let isActive = false;
console.log(isActive);

// 4. Create one undefined variable and print typeof.
let x;
console.log(typeof x); // undefined

// 5. Create one array with 6 animal names.
let animals = ["Dog", "Cat", "Elephant", "Lion", "Tiger", "Monkey"];
console.log(animals);

// 6. Print second animal from array.
console.log(animals[1]); // Cat

// 7. Print last animal from array using length.
console.log(animals[animals.length - 1]); // Monkey

// 8. Create object with bike details (name, model, color).
let bike = {
  name: "Yamaha",
  model: "R15",
  color: "Blue"
};
console.log(bike);

// 9. Print bike color from object.
console.log(bike.color); // Blue

// 10. Create two variables and subtract values.
let a = 20;
let b = 10;
console.log(a - b); // 10

// 11. Create two variables and divide values.
let c = 50;
let d = 5;
console.log(c / d); // 10

// 12. Find 15 % 2.
console.log(15 % 2); // 1

// 13. Find 2 ** 5.
console.log(2 ** 5); // 32

// 14. Create variable with 5 and use post increment.
let num1 = 5;
console.log(num1++); // 5
console.log(num1);   // 6

// 15. Create variable with 10 and use pre increment.
let num2 = 10;
console.log(++num2); // 11

// 16. Create variable with 20 and use post decrement.
let num3 = 20;
console.log(num3--); // 20
console.log(num3);   // 19

// 17. Create variable with 50 and use pre decrement.
let num4 = 50;
console.log(--num4); // 49

// 18. Check 100 > 50.
console.log(100 > 50); // true

// 19. Check 25 < 10.
console.log(25 < 10); // false

// 20. Check 50 >= 50.
console.log(50 >= 50); // true

// 21. Check 30 <= 25.
console.log(30 <= 25); // false

// 22. Check 10 == "10".
console.log(10 == "10"); // true

// 23. Check 10 === "10".
console.log(10 === "10"); // false

// 24. Check 25 != "25".
console.log(25 != "25"); // false

// 25. Check 25 !== "25".
console.log(25 !== "25"); // true


// 26. Use AND operator (&&)
// Returns true only if both conditions are true
console.log(10 > 5 && 20 > 15); // true

// 27. Use AND operator (&&)
// Returns true only if both conditions are true
console.log(5 > 10 && 20 > 15); // false


// 28. Use OR operator (||)
// Returns true if any one condition is true
console.log(5 > 10 || 20 > 15); // true

// 29. Use OR operator (||)
// Returns true if any one condition is true
console.log(2 > 5 || 1 > 10); // false


// 30. Use NOT operator (!)
// Opposite of the result
console.log(!(10 > 5)); // false

// 31. Use NOT operator (!)
// Opposite of the result
console.log(!(5 > 10)); // true


// 32. Create ternary operator:
// if 50 > 25 print "True"
// else print "False"
let result1 = (50 > 25) ? "True" : "False";
console.log(result1);

// 33. Create ternary operator:
// if 18 >= 21 print "Adult"
// else print "Minor"
let result2 = (18 >= 21) ? "Adult" : "Minor";
console.log(result2);

// 34. Create one array with 5 city names and print third city.
let cities = ["Chennai", "Delhi", "Mumbai", "Bangalore", "Hyderabad"];
console.log(cities[2]); // Mumbai

// 35. Create one object with employee details and print employee name.
let employee = {
  name: "Krishna",
  id: 101,
  role: "Developer"
};
console.log(employee.name); // Krishna

// 36. Create variable with string "100" and print typeof.
let strNum = "100";
console.log(typeof strNum); // string

// 37. Create variable with number 100 and print typeof.
let num = 100;
console.log(typeof num); // number

// 38. Create one null variable and print it.
let val = null;
console.log(val); // null

// 39. Create one array with mixed datatypes.
let mixedArray = [1, "Hello", true, null, undefined];
console.log(mixedArray);

// 40. Create object with student details:
// name, mark, passed(boolean)
let student = {
  name: "Krishna",
  mark: 85,
  passed: true
};
console.log(student);