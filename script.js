let mode=30; 
const modesEl = document.getElementById("modes");
const intervalsEl = document.getElementsByClassName("interval");
const counterEl= document.getElementById("count");
const passageEl= document.getElementById("passage");
const hintEl= document.getElementById("hint");
const resultsEl= document.getElementById("results");
const wpmEl= document.getElementById("wpm");
const rawwpmEl= document.getElementById("rawwpm");
const accuracyEl= document.getElementById("accuracy");
const bestEl= document.getElementById("best");
const charsEl= document.getElementById("chars");
const resetEl= document.getElementById("reset");
const clearEL = document.getElementById("clear");
const cccountEl = document.getElementById("cccount");
const icccountEl = document.getElementById("icccount");
const proxyEl = document.getElementById("proxy");
let passage="";let letters;
const state = {
  index: 0,              
  status: "ready",       
  totalKeystrokes: 0,    
  correctKeystrokes: 0,
  duration:0,
  startTime:0, 
  timerId: null,         
  endTime: 0,
  best: [0,0,0]           
};

modesEl.addEventListener("click", (evt)=>{
    if(evt.target.dataset.seconds){
        for(let i=0;i<3;i++){
            intervalsEl[i].className="interval";
        }
        mode=Number(evt.target.dataset.seconds);
        evt.target.className="interval active";
        resetEl.click();    
        evt.target.blur();
    }
    counterEl.textContent=mode;
})

function keepCursorLine() {
    const lineHeight = parseFloat(getComputedStyle(passageEl).lineHeight); // e.g. 45
    const currentLine = Math.round(letters[state.index].offsetTop / lineHeight);
    passageEl.scrollTo({ top: Math.max(0, currentLine - 1) * lineHeight, behavior: "smooth" });
}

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

function renderPassage(string){
    passageEl.textContent="";
    for(let ch of string){
        let elem = document.createElement("span");
        elem.classList.add("letters");
        if(ch==" ") elem.classList.add("space");
        elem.textContent=ch;
        passageEl.append(elem);
    }
    letters=document.getElementsByClassName("letters");
    letters[0].classList.add("current");
    passageEl.scrollTop = 0;
}
renderPassage(passage);

function startTest(){
    hintEl.textContent="Test Started !!";
    state.startTime = Date.now();
    state.endTime= state.startTime + (mode*1000);
    state.timerId = setInterval(function(){
        const remTime = Math.ceil((state.endTime - Date.now())/1000.0);
        counterEl.textContent=remTime;
        if(remTime<5){
            counterEl.style.color="red";
        }
        if (remTime<=0) {
            endTest();
        }
    },50);
    state.status='running';
}

function endTest(){
    hintEl.textContent="Test Finished. Press Reset to restart.";
    const now=Date.now();
    state.endTime=now;
    state.duration = now-state.startTime;
    state.status="finished";
    clearInterval(state.timerId);
    getResult();
};

let chart = new Chart(document.getElementById("historyChart"), {
  type: "line",
  data: { labels: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
     datasets: [
        { label: "WPM-15", data: [/* wpm values */] },
        { label: "WPM-30", data: [/* wpm values */] },
        { label: "WPM-60", data: [/* wpm values */] }
    ] },
  options:{ maintainAspectRatio: false },
});

function getResult(){
    let i=1; 
    if (mode==15) i=0;
    if (mode==30) i=1;
    if (mode==60) i=2;
    proxyEl.classList.add("hidden");
    resultsEl.classList.remove("hidden");
    let wpm, cc, icc, rawwpm, accuracy, min;
    cc= passageEl.querySelectorAll(".correct").length;
    icc= passageEl.querySelectorAll(".incorrect").length;
    min= state.duration/(1000.0*60);
    wpm = Math.round((cc/5.0)/min);
    if((state.best[i]<wpm)){
        state.best[i]=wpm;
    }
    if((cc+icc)!=0){
     storageManager.addData(wpm,state.best[i],mode);
    }
    rawwpm=Math.round(((cc+icc)/5.0)/min);
    accuracy=((icc+cc)==0)? 0 : Math.round((cc/(cc+icc))*100);
    wpmEl.textContent=wpm;
    rawwpmEl.textContent=rawwpm;
    accuracyEl.textContent=`${accuracy}%`;
    storageManager.fetchData(mode);
    if (mode==15) bestEl.textContent= storageManager.best15;
    if (mode==30) bestEl.textContent= storageManager.best30;
    if (mode==60) bestEl.textContent= storageManager.best60;
    cccountEl.textContent=cc;
    icccountEl.textContent=icc;
    updateChart();
}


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
            keepCursorLine();
        }
    }
    let key = ""; 
    if((evt.key.length===1)&&((state.status)!=="finished")&&(evt.ctrlKey==false)&&(evt.altKey==false)&&(evt.metaKey==false)){
        evt.preventDefault();
        if(state.status=="ready"){startTest();}
        key= evt.key;
        if(key===(letters[state.index].textContent)){
            if (state.index===(passage.length-1)){
                letters[state.index].className="letters correct";
                state.correctKeystrokes++;
                state.totalKeystrokes++;
                state.status="finished";endTest();
            }
            else{
                letters[state.index].className="letters correct";
                state.index++;
                letters[state.index].className="letters current";
                keepCursorLine();
                state.correctKeystrokes++;
                state.totalKeystrokes++;
            }
        }
        else{
            if (state.index===(passage.length-1)){
                if(letters[state.index].textContent==" "){
                    letters[state.index].className="letters incorrectspace incorrect";
                }
                else{
                    letters[state.index].className="letters incorrect";
                }
                state.totalKeystrokes++;
                state.status="finished";endTest();
            }
            else{
                if(letters[state.index].textContent==" "){
                    letters[state.index].className="letters incorrectspace incorrect";
                }
                else{
                    letters[state.index].className="letters incorrect";
                }
                state.index++;
                letters[state.index].className="letters current";
                keepCursorLine();
                state.totalKeystrokes++;
            }
        }
    }
})

resetEl.addEventListener("click", function (evt){
    evt.target.blur();
    counterEl.style.color="black";
    clearInterval(state.timerId);
    counterEl.textContent=mode;
    proxyEl.className="proxy";
    resultsEl.classList.add("hidden");
    state.index=state.totalKeystrokes=state.correctKeystrokes=0;
    state.status="ready";
    hintEl.textContent="Start typing to Begin!!"
    passage=generatePassage(100);
    renderPassage(passage);
})

let storageManager ={
    data15:[],best15:0,
    data30:[],best30:0,
    data60:[],best60:0,
    fetchData: function(mode){
        if(mode==15){
            this.data15=JSON.parse(localStorage.getItem(`15`)) || [];
            this.best15=JSON.parse(localStorage.getItem(`b15`)) || 0;
        }
        if(mode==30){
            this.data30=JSON.parse(localStorage.getItem(`30`)) || [];
            this.best30=JSON.parse(localStorage.getItem(`b30`)) || 0;
        }
        if(mode==60){
            this.data60=JSON.parse(localStorage.getItem(`60`)) || [];
            this.best60=JSON.parse(localStorage.getItem(`b60`)) || 0;
        }
    },
    addData: function(val,best,mode){
        this.fetchData(mode);
        if(mode==15){
            if(this.data15.length>=20)
            this.data15.shift();
            this.data15.push(val);
            localStorage.setItem(`15`, JSON.stringify(this.data15));
            if(best>this.best15){
                this.best15=best;
                localStorage.setItem(`b15`,this.best15);
            }
        }
        if(mode==30){
            if(this.data30.length>=20)
            this.data30.shift();
            this.data30.push(val);
            localStorage.setItem(`30`, JSON.stringify(this.data30));
            if(best>this.best30){
                this.best30=best;
                localStorage.setItem(`b30`,this.best30);
            }
        }
        if(mode==60){
            if(this.data60.length>=20)
            this.data60.shift();
            this.data60.push(val);
            localStorage.setItem(`60`, JSON.stringify(this.data60));
            if(best>this.best60){
                this.best60=best;
                localStorage.setItem(`b60`,this.best60);
            }
        }
    },
    clearData: function(){
        localStorage.removeItem("15");
        localStorage.removeItem("b15");
        localStorage.removeItem("30");
        localStorage.removeItem("b30");
        localStorage.removeItem("60");
        localStorage.removeItem("b60");
        state.best=[0,0,0];
    }
};
clearEL.addEventListener("click", function(){ 
    storageManager.clearData();
    updateChart();
})

function updateChart(){
    storageManager.fetchData(15);
    storageManager.fetchData(30);
    storageManager.fetchData(60);
    chart.data.datasets[0].data=storageManager.data15 || [];
    chart.data.datasets[1].data=storageManager.data30 || [];
    chart.data.datasets[2].data=storageManager.data60 || [];
    chart.update();
}
updateChart();