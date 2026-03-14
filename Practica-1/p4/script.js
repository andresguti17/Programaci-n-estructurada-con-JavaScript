let clicks = 0;

function contarClicks() {
    const total = document.getElementById("total");

    clicks += 1;

    total.innerHTML = "Clics: " + clicks;
}