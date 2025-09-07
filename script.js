// Single line comment
/* Multi-line comment
    This is a multi-line comment
    that spans multiple lines
*/

/* Data Types
let numberTypeVariable = 42; // Number
let string_type_variable = "Hello, World!"; // String
let booleanTypeVariable = true; // Boolean
let arrayTypeVariable = [1, 'a', true] // Array
let objectTypeVariable = { "name": 'Pratik', age: 42 }; // Object
let nullTypeVariable = null; // Null
var undefinedTypeVariable; // Undefined

const name = null;

console.log('Outside test', a);

var a = 5;

function test(){
let b = 10;

    a = a + 5;
    console.log('Inside test', a);

}

test();




function sum(a, b=10){
    if(typeof a != 'number' || typeof b != 'number'){
        return 'Unsupported type';
    }

    return a + b;
}

const multiply = (argA, argB) => argA * argB;


function findWeekDayByNumber(num){
 // number must be between 1 and 7
 // return the weekday for the specific 
 // number; i.e; 1 -> sunday, 2-> monday and so on
} 

console.log(multiply(1)); 
console.log(multiply(2, 5)); // 10
console.log(multiply('2', 'abc'));



//--------------Switch Case Eample-----------------------

function findWeekDayByNumber(dayNumber) {
    // number must be between 1 to 7
    let dayName;
  
    switch (dayNumber) {
      case 1:
        dayName = "Sunday";
        break;
  
      case 2:
        dayName = "Monday";
        break;
  
      case 3:
        dayName = "Tuesday";
        break;
  
      case 4:
        dayName = "Wednesday";
        break;
  
      case 5:
        dayName = "Thursday";
        break;
  
      case 6:
        dayName = "Friday";
        break;
  
      case 7:
        dayName = "Saturday";
        break;
  
      default:
        dayName = "Invalid day number";
    }
  
    return dayName;
  }
  
  let day = 3;
  let dayName = findWeekDayByNumber(day);
  console.log(dayName);


  */

   /*
  // Display functions and take user user input
  alert("Hello world!");
  document.write("Hello world from document!");
 
  const Promtedvalue = "Different";
  const promtedValue = prompt("Input enter something");
  document.write(promtedValue);

  // Loop statements

 
  For loop
  Syntax 
  for(initialization; condition; increment/decrement){
    // statements
  }

  while
  Syntax
  while(condition){
    // statement
  }

  do while
  Syntax
  do{
  // statement
  } while(condition)

  for each
  Array.forEach(arrElement => // statement)

  for each (condition){
  }
    

  // JS Operators
  - Arthmetic operator (+, -, /, *, %, ++, --);
  - Assignment operator (=, +=, -=, *=, /=, etc);
  - Comparison operator (==, ===, !=, >, <, >=, <=, !==);
  - Logical operator (&&, ||, !);
  - Conditional operator or Ternary operator; (condition ? true expression : false expression)
  */
 

  // Find a prime number from 1 to 150

  const arr1 = [1,2,3,'one', true];
  const arr2 = new Array(1, 2, 'a');
  const subjects = new Array();


  // for(let i = 0; i < arr1.length; i++){
  //   document.write(arr1[i]);

  //   document.write("<br />");
  // }
  subjects[0] = "SL";
  subjects.push("SE");
  subjects.push("NM"); 
  subjects.push("DBMS");

  const numArr = [2,4,5,6];

  console.log(subjects)
  subjects.forEach(subject => document.write(<div>${subject}</div>));

  const subjectJoin = subjects.join(',');

  const concatArr = subjects.concat(arr1);

  const multArr = numArr.map(el => el * 2);

  const multiDimensionArr = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
  ];

  