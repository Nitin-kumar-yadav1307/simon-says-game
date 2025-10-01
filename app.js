let gameseq = [];
let playerseq = [];
let highscore= 0;

let btns =['red','yellow','blue', 'purple'];
let start = false ;
let  level =0;
let h2 = document.querySelector("h2");
let hs = document.querySelector('.highscore');
  
document.addEventListener("keypress", function(){
    if(start == false){
        console.log(" game started");
        start = true;
        levelUp();
    }
});
  function flashUp(btn){
 btn.classList.add('flash');
 setTimeout(function(){
    btn.classList.remove('flash');
 },250);
  }

  function userFlash(btn){
     btn.classList.add('userflash');
 setTimeout(function(){
    btn.classList.remove('userflash');
 },250);
  }

  function levelUp(){
    playerseq =[];
    level++;
    h2.innerText = ` Level ${level}`;
    let randIdx = Math.floor(Math.random()*btns.length);
    let randColor = btns[randIdx];
    let flashBtn = document.querySelector(`.${randColor}`);
    gameseq.push(randColor);
    flashUp(flashBtn);
    console.log(gameseq);
    // console.log(randColor);
    

  }

  function checkAns(idx){
    if( playerseq[idx] == gameseq[idx]){
      if(playerseq.length == gameseq.length){
        setTimeout(levelUp,1000);
      }
    }
    else{
      h2.innerHTML = `Game over! <b> your score : ${level}</b> , press any key to restart the game`;
      document.querySelector("body").style.backgroundColor="red";
      setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
      },150);
      bestscore();
      reset();
    
    }

  }

  function btnPress(){
    
    let btn = this;
   
   let  userColor = btn.getAttribute("id");
    playerseq.push(userColor);
     userFlash(btn);

     checkAns(playerseq.length - 1);


  }

  let allBtns = document.querySelectorAll(".btn")
  for( let btn of allBtns){
    btn.addEventListener("click",btnPress);
  }

  function reset(){
    start=false;
    level = 0;
    gameseq=[];
    playerseq=[]
  }

function bestscore(){
  if(level>highscore){
    highscore=level;
    hs.innerText = `Highscore:${highscore}`;
  }
}
 