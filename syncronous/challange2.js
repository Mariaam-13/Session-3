//function that calls another function

function second_fun()
{
    console.log("in second function")
    return false ;
}

function first_fun()
{
    console.log("in first function")
    second_fun()
}

console.log("start")
first_fun();
console.log("##################################################")