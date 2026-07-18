//function that takes a name and a callback, prints a greeting, then executes the callback.
function greet(name)
{
    console.log("Hello" , name);
}

function user(callback)
{
    username= "mariam";

    callback(username);
}

user(greet);
