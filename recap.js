// function add(a, b) {
// return a + b;
// } 
// let result = add(5,3);
// console.log(result); 


// function add(num1, num2) {
//     const sum = num1 + num2;
//     return sum;
// }
// const total = add(12, 16)
// console.log('value of total', total);

// ---------------- END -------------------

// 1. how to declare function
function firstFunction(){

}

function divide(num1, num2){
const result = num1 / num2;
console.log('Divide result', result);
}

// 2. how to call a function
firstFunction()

// 3. How to deal with parameter
divide(500, 8)

//  4. how to deal with return

function doMath(a, b, c, d){
    const firstSum = a + b;
    const secondSum = c + d;
    const multiplied = firstSum * secondSum;
    const divided = multiplied / 4;
    return divided;
}
const result = doMath(4, 8, 16, 24);

//  5. call function with variable
const denominator = 2;
divide(result, denominator);
