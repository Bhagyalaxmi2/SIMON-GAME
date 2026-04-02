let gamesequence=[];
let usersequence=[];
let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress", function(){
    if(started==false){
console.log("gamestarted");
started=true;
levelup();
    }

});
function gameflash(btn){
btn.classList.add("flash");
setTimeout(function(){
    btn.classList.remove("flash");
}, 250);
}
function userbtnflash(btn){
btn.classList.add("userflash");
setTimeout(function(){
    btn.classList.remove("userflash");
}, 250);
}
function levelup(){
    usersequence=[];
    level++;
    h2.innerText=`level ${level}`;
    let randidx =Math.floor(Math.random()*3);
    let randcolor= btns[randidx];
    let randbtn= document.querySelector(`.${randcolor}`);
    //console.log(randidx);
    //console.log(randcolor);
    gamesequence.push(randcolor);
    console.log(gamesequence);
    
    gameflash(randbtn);
}
function checkans(){
  console.log("curr level:", level); 
 let idx=level-1;
 
  if(usersequence[idx]===gamesequence[idx]){
    if(usersequence.length==gamesequence.length){
        setTimeout(levelup, 1000);
      
    }
   // console.log("samevalue");

} else{
    h2.innerHTML =`Game Over! your score was<br> ${level-1} <br>Press any key to start again`;
   document.querySelector("body").style.backgroundColor = "red";
   setTimeout(function(){
    document.querySelector("body").style.backgroundColor = "white";
    
   }, 150);
   reset();
}
}
function btnpress(){
  //  console.log(this);
let btn =this;
userbtnflash(btn);

usercolor=btn.getAttribute("id");
usersequence.push(usercolor);
checkans(usersequence.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click", btnpress);
}
 function reset(){
     gamesequence=[];
     usersequence=[];
     started=false;
     level=0;
 }
















