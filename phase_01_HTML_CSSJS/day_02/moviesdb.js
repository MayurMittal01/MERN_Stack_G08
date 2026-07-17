
var btn = document.getElementById("submit")

btn.addEventListener("click",handleClick)

function handleClick(){
    alert("button is trigerred")

    var image=document.getElementById("url")
    var title=document.getElementById("title")
    var rating=document.getElementById("rating")

    var inpImage = image.value
    var inpTitle = title.value
    var inpRating = rating.value
    console.log(inpImage)

    var movieDiv = document.getElementById("MovieCards")

    movieDiv.innerHTML=`
    <div class="card">
           <img src="${inpImage}" alt="">
           <p>Movie: ${inpTitle} </p>
           <h3>Rating: ${inpRating} </h3>
        </div>
`
image.value=""
title.value=""
rating.value=""
    
}