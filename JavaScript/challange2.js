//a code snippet mixing synchronous logs and setTimeout(0)
console.log("1");

setTimeout(() => {console.log("3")}, 0)

console.log("2");