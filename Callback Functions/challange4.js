//simple authentication flow using callbacks (login → success message → next step).

function login(callback)
{
    console.log("Login")
    callback(last);
}
function message(callback)
{
    console.log("Successed");
    callback()
}
function last(callback)
{
    console.log("final step");
}
login(message)
