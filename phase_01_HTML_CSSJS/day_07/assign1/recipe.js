let cardContainer = document.getElementById("cardsContainer");

let fetchData = async (value = "") => {

    let response;

    // If search box is empty, get all recipes
    if (value == "") {
        response = await fetch("https://dummyjson.com/recipes");
    }
    // If user searches something
    else {
        response = await fetch(`https://dummyjson.com/recipes/search?q=${value}`);
    }

    let data = await response.json();

    let arr = data.recipes;

    cardContainer.innerHTML = "";

    arr.forEach((element, i) => {

        cardContainer.innerHTML += `
            <div id="d-${i}">
                <img src="${element.image}">
                <h3>${element.name}</h3>
                <p>Time: ${element.prepTimeMinutes}</p>
                <button onclick="handleDelete(${i})">Delete</button>
            </div>
        `;
    });
};


// Show all recipes when website opens
fetchData();


function handleDelete(divId) {

    let div = document.getElementById(`d-${divId}`);

    div.remove();
}


function searchRecipe() {

    let inp = document.getElementById("inp").value;

    fetchData(inp);

    document.getElementById("inp").value=""
}