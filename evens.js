const nums = [12, 13, 25, 26, 46, 59];
/**
 * 1. loop through the array to get each element 
 * 2. identify even numbners
 * 
*/
for(const num of nums){
    console.log(num);
    const evens = [];
    if(num % 2 === 0){
        console.log('even', num);
    }
}
