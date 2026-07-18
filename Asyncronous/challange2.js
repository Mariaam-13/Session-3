//function that prints numbers from 1 to 5, each number after 1 second delay

function delay()
{
    for(let i = 1 ; i < 6 ; i++)
    {
        setTimeout(function(){console.log(i)} ,  i*1000)
    }
}

delay()