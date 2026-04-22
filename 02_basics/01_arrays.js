// array

const myArr = [0, 1, 2, 3, 4, 5]
const myHeors = ["shaktiman", "naagraj"]

const myArr2 = new Array(1, 2, 3, 4)
console.log(myArr[1]);

// Array methods

// myArr.push(6)
// myArr.push(7)
// myArr.pop()

myArr.unshift(9)
myArr.shift()


console.log(myArr.includes(9));
console.log(myArr.indexOf(3));

const newArr = myArr.join()
// myArr.join() in JavaScript is used to convert an array into a string.

console.log(myArr);
console.log( newArr);

// split() is a string method that converts a string into an array.
const str = "1,2,3,4";
const arr = str.split(",");

console.log(arr);

// slice, splice
console.log("kklfjlsjlsjflsjflfjlsdfjlsdfj")
console.log(myArr)
console.log("A ", myArr);

const myn1 = myArr.slice(1, 3)

console.log(myn1);
console.log("B ", myArr);
console.log("kklfjlsjlsjflsjflfjlsdfjlsdfj")


console.log(myArr)
const myn2 = myArr.splice(1, 3)
console.log("C ", myArr);
console.log(myn2);

// ✅ Correct understanding:
// join() → array → string
// split() → string → array
