const input = document.getElementById("sentences")
const timeDisplay = document.getElementById("time")

let timer = 0
let speed = 0 
let interval = null

function startTest() {
    //alert("start")
    input.disabled = false
    input.focus()
    interval = setInterval(()=>{
        timer += 1
        timeDisplay.innerText = timer
    }, 1000)
}

function stopTest() {
    // alert("stop")
    input.disabled = true
    let min = timer
    timeDisplay.innerText = Math.round(min)
    // alert(min)
    let typeText = input.value.trim()
    let words = typeText.split(" ").length
    document.getElementById("words").innerText = words
    // console.log(words)
    clearInterval(interval)
    let mins = timer / 60
    speed = words / mins
    document.getElementById("speed").innerText = Math.round(speed)
}