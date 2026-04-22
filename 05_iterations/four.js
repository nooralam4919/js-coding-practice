const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
}

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    console.log(programming[key]);
}


// declaration of map
const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const key in map) { 
    console.log(key);    // this will not work (map) is not itratable
}


for (const [key, value] of map) {
    console.log(key, value);
}


// | Feature  | `for...in`        | `for...of`          |
// | -------- | ----------------- | ------------------- |
// | Works on | Objects           | Arrays, Map, String |
// | Gives    | Keys / Index      | Values              |
// | Use case | Object properties | Iterable values     |



// 🔹 When to use what?
// Use for...in → when working with objects
// Use for...of → when working with arrays, maps, strings
// 🔹 Easy Memory Trick

// 🔑 for...in → keys
// 📦 for...of → values (items)

// 🔹 One-line summary
// for...in → “give me keys”
// for...of → “give me values”
