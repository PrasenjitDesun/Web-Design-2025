const row = document.getElementById("sliderRow");

function updateClasses() {
    const cards = [...row.children];
    cards.forEach(card => card.classList.remove("center", "side"));

    cards[0].classList.add("side");
    cards[1].classList.add("center");
    cards[2].classList.add("side");
}

function rotateRight() {
    row.appendChild(row.firstElementChild);
    updateClasses();
}

function rotateLeft() {
    row.prepend(row.lastElementChild);
    updateClasses();
}

document.getElementById("arrowLeft").onclick = rotateLeft;
document.getElementById("arrowRight").onclick = rotateRight;

setInterval(rotateRight, 4000);

updateClasses();
