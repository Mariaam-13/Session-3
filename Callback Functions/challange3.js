//function that simulates loading data and calls a callback when the loading is finished.

function loading(callback)
{
    console.log("loading....");

    setTimeout(() => {
        console.log("loading finish");
        callback();
     }, 2000 )

}
function data()
{
    console.log("your data is here");
}

loading(data) ;