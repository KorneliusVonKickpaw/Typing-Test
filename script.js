let mode; 
const modesEl = document.getElementById("modes");
modesEl.addEventListener("click", (evt)=>{
    if(evt.target.dataset.seconds)
    mode=Number(evt.target.dataset.seconds);
})
const counterEl= document.getElementById("count");
const passageEl= document.getElementById("passage");
const hintEl= document.getElementById("hint");
const resultsEl= document.getElementById("results");
const wpmEl= document.getElementById("wpm");
const rawwpmEl= document.getElementById("rawwpm");
const accuracyEl= document.getElementById("accuracy");
const bestEl= document.getElementById("best");
const charsEl= document.getElementById("chars");
const restartEl= document.getElementById("reset");
