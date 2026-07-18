//example showing how async tasks are delayed until the call stack is empty.

console.log("start");

setTimeout(() => {console.log("finish")} , 0)

for(let i = 1 ; i < 6 ; i++)
{
    console.log(i);
}