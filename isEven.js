
function isEven (number){
     console.log(number, 'divided by % of 2', number % 2);
     if(number % 2 === 0){
        return true;
     }
     else {
        return false;
     }
}
const result = isEven(57)
console.log('isEven', result);