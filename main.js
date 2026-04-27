let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0


function increment() {
    count += 1
    countEl.innerText = count
}
function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    console.log(count);
    count = 0
    countEl.innerText = 0
}

save()


// let welcomeEl = document.getElementById("welcome-el")
// let greeting = ("Welcome back")
// let name = ("Farangiz")
// welcomeEl.innerText = (greeting + " " + name)

// welcomeEl.innerText += "👋"


    