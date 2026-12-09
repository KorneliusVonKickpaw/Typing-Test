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


const state = {
  index: 0,              
  status: "ready",       
  totalKeystrokes: 0,    
  correctKeystrokes: 0,  
  duration: 30,           
  timerId: null,         
  endTime: 0,            
};

function endTest(){};

document.addEventListener("keydown", function (evt){
    if(evt.key==="Backspace"){
        if(state.index==0){
            return;
        }
        else if (state.status =="finished"){
            return;
        }
        else{
            letters[state.index].className="letters";
            state.index = state.index-1;
            letters[state.index].className="letters current";
        }
    }


    let key = ""; 
    if((evt.key.length===1)&&((state.status)!=="finished")&&(evt.ctrlKey==false)&&(evt.altKey==false)&&(evt.metaKey==false)){
        evt.preventDefault();
        state.status="running";
        key= evt.key;
        if(key===(letters[state.index].textContent)){
            if (state.index===(passage.length-1)){
                letters[state.index].className="letters correct";
                state.correctKeystrokes++;
                state.totalKeystrokes++;
                state.status="finished";
            }
            else{
                letters[state.index].className="letters correct";
                state.index++;
                letters[state.index].className="letters current";
                state.correctKeystrokes++;
                state.totalKeystrokes++;
            }
        }
        else{
            if (state.index===(passage.length-1)){
                letters[state.index].className="letters incorrect";
                state.totalKeystrokes++;
                state.status="finished";
            }
            else{
                letters[state.index].className="letters incorrect";
                state.index++;
                letters[state.index].className="letters current";
                state.totalKeystrokes++;
            }
        }
    }
    if(state.status==="finished") endTest();
    console.log(state);
})

