//Simulate a delayed message system using setTimeout.

let message = "Hello";
console.log("checking new message");
setTimeout(() => {
    console.log("message sent:" , message)
}, 3000)