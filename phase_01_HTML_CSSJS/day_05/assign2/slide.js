let arr =[
    "https://tse3.mm.bing.net/th/id/OIP.xA1UiM4oWy-l8uNEdr-1egHaFj?r=0&pid=Api&h=220&P=0",
    "https://tse1.mm.bing.net/th/id/OIP.1NFKE7i_DkqUckgfF8MyxQHaEK?r=0&pid=Api&h=220&P=0",
    "https://tse2.mm.bing.net/th/id/OIP.IzaJzQS3iuG1WqqISFZsNwHaEK?r=0&pid=Api&h=220&P=0",
    "https://tse1.mm.bing.net/th/id/OIP.z9OAOQdHgwsteAiNzjUlJgHaEo?r=0&pid=Api&h=220&P=0",
    "https://tse2.mm.bing.net/th/id/OIP.dqCnXxMWCd74GNi3ePG8FAHaFn?r=0&pid=Api&h=220&P=0",
    "https://tse1.mm.bing.net/th/id/OIP.bRK143Y0xfbtdTfnWgY_TwHaEK?r=0&pid=Api&h=220&P=0"
]

let container = document.getElementById("container")
let index=0
let movies = document.createElement("img")

setInterval(function(){
    // <img src>
    movies.setAttribute("src", arr[index])
    container.appendChild(movies)
    index++
    if (index == arr.length) {
        index = 0;
    }

},2000)




