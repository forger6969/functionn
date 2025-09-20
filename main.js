let change = document.getElementById(`change`)
let bodyy = document.querySelector(`.container`)

function key() {
    bodyy.innerHTML = `
    <p class="text">Машина завелась!</p>
    `
}

function openn() {
    bodyy.innerHTML = `
    <p class="text">Дверь открыта!</p>
    `
}

function closee() {
    bodyy.innerHTML = `
    <p class="text">Дверь закрыта!</p>
    `
}

function openBag() {
    bodyy.innerHTML = `
    <p class="text">Багажник открыт!</p>
    `
}