

// function definition
function sayMyName(){
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
}

// sayMyName => reference => it will tell where the function is located

// sayMyName() => declaration => this will execute the function (imp) 



 

// function addTwoNumbers(number1, number2){

//     console.log(number1 + number2);
// }


// (number1, number2) => are the function parameters
function addTwoNumbers(number1, number2){

    // let result = number1 + number2
    // return result
    return number1 + number2
}

// value pass in the function is (argumnet)
const result = addTwoNumbers(3, 5)

// console.log("Result: ", result);


function loginUserMessage(username = "sam"){
    // in js "" empty value is consider as false (imp)
    // undifined is also false
    if(!username){
        console.log("PLease enter a username");
        return
    }
    return `${username} just logged in`
}

// console.log(loginUserMessage("hitesh"))
// console.log(loginUserMessage("hitesh"))








// (...nums1) is rest operator => it is used when the argument passing into function paramenter if greater
// in this (200, 400, 500, 2000) 4 argument and (val1, val2,) 2 paramenters so it will return array [200, 400, 500, 2000]
function calculateCartPrice(...num1){
    return num1
}

// console.log(calculateCartPrice(200, 400, 500, 2000))
// output [200, 400, 500, 2000]


const myfunction = ()=>{

}












const user = {
    username: "hitesh",
    price: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

handleObject(user); // Username is hitesh and price is 199
// if the object key in (user) is change then the that key will be undefined => Username is hitesh and price is undefined

// handleObject(user)
handleObject({username: "sam", price: 399})  // we can create obj and pass the argument to function paramentes => output Username is sam and price is 399

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 1000]));