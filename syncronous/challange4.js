//function depends on the result of another function.

function middle(num)
{
    console.log(num / 2);
}

function total(a, b, c)
{
    return a + b + c ;
}

let a = 5 ;
let b = 10 ;
let c = 3 ;
middle(total(a , b, c));