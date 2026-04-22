const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        // this will referes the current context, which means (username) is in the same contest (user{})
        console.log(this); // ==> this will return the current context like {usrname, price, Function : welcomeMassage }
    }

}

// user.welcomeMessage()
// user.username = "sam" => this will change the value in currect context
// user.welcomeMessage()

// console.log(this);  => there is no currect context (node) enviroument
// console.log(this);  ==> in brouser this will return the (window)




 

// function chai(){
//     let username = "hitesh"
//     console.log(this.username); ===> in the function this will not work it only work in (obj) imp*****
// }

// chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);  ===> in the function this will not work it only work in (obj) imp*****
// }

const chai =  () => {
    let username = "hitesh"
    console.log(this.username); // ===> in the function this will not work it only work in (obj) imp*****
}


// chai()




// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// if you use {} then you have to write (return) otherwise no required (explicitly return)

// const addTwo = (num1, num2) =>  num1 + num2 // if you have one line of code that you want ot return (implicitly return)

// const addTwo = (num1, num2) => ( num1 + num2 )  // if you have one line of code that you want ot retur

const addTwo = (num1, num2) => ({
    username: "hitesh" // if you returing the (obj{}) then use ({val:12})
})


console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()