//program that demonstrates how JavaScript executes line by line despite asynchronous behavior.
console.log("1");

setTimeout(() => {console.log("2")}, 2000)

console.log("3");
console.log("4");
console.log("5");