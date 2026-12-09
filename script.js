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
let passage="";
function generatePassage(count){
    let string="";
    for(let i=0; i<count; i++){
        let ran = Math.floor((Math.random())*(words.length));
        if(i!=0){
            string= string + " " + words[ran];
        }
        else{
            string= string + words[ran];
        }
    }
    return string;
}
passage = generatePassage(100);
let letters;
function renderPassage(string){
    passageEl.textContent="";
    for(let ch of string){
        let elem = document.createElement("span");
        elem.classList.add("letters");
        elem.textContent=ch;
        passageEl.append(elem);
    }
    letters=document.getElementsByClassName("letters");
    letters[0].classList.add("current");
}
renderPassage(passage);
