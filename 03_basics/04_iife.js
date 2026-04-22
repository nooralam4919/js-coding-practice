// Immediately Invoked Function Expressions (IIFE)


(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})(); // this code continusly run untill you use (;) it will stop the IIFE function

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')

