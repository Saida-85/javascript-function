// function doubleOrHalf(price, isDouble) {
//     if (isDouble === true) {
//         const askingPrice = price * 2;
//         return askingPrice;
//     }
//     else {
//         const askingPrice = price / 2;
//         return askingPrice;
//     }
// }

// const myPrice = doubleOrHalf(100, true);
// console.log('Price for Mango People', myPrice);
// const leaderPrice = doubleOrHalf(100, false);

// -----------------------

// function firstElementDouble(array) {
//     console.log('got the paraneter value', array);
//     const firstElement = array[0];
//     const doubled = firstElement * 2;
//     return doubled;
// }

// const numbers = [45, 8, 7, 542, 69, 12];
// const doubled = firstElementDouble(numbers);
// console.log('double of the first element', doubled);

// ----------------------------------------------


const student = {
    name: 'abul kabul',
    id: 15,
    marks: 78,
}
function isStudentAPlus(){
    console.log('Got the student', student);
    const marks = student.marks;
    console.log('his marks', marks);
    if(marks >= 80){
        return true;
    }
    else{
        return false;
    }
}

const isAPlus = isStudentAPlus(student);

