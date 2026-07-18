//calculator function that takes two numbers and a callback for operations (add, subtract, multiply).

function calculator( a , b , operation)
{
    console.log("result:" , operation(a , b))

}

function add(a , b)
{
    return a+b ;
}

function sub(a , b)
{
    return a - b ;
}

function mult(a , b)
{
    return a * b ;
}

calculator(5 , 3, add )
calculator(5 , 3, sub )
calculator(5 , 3, mult )