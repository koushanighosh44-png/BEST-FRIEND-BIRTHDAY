// TYPING EFFECT
// MESSAGE
const msg = "HAPPY BIRTHDAY PALLABI ❤️"; // tomaar message

let i = 0;
const typing = document.getElementById("typing");

const typeInterval = setInterval(() => {
  if(i < msg.length){
    typing.innerHTML += msg[i];
    i++;
  } else {
    clearInterval(typeInterval);
  }
}, 120); // 120ms por ekta letter


// START CELEBRATION
function startCelebration(){
  document.getElementById("popup").style.display="none";
  document.getElementById("black").style.display="flex";
}

// YES CANDLES
function yesCandles(){
  const music=document.getElementById("music"); // audio tag HTML e thakte hobe
  music.currentTime=0;
  music.play().catch(err => console.log("Autoplay blocked:", err));


  const black=document.getElementById("black");
  black.style.background="#000";

  const box=document.getElementById("candles");

  // 23 candles
  for(let i=0;i<23;i++){
    let c=document.createElement("div");
    c.className="candle";
    box.appendChild(c);
  }

  // Balloons only during candles
  balloons(50);

  // Fade out candles slowly
  setTimeout(()=>{
    document.querySelectorAll(".candle").forEach(c=>c.style.opacity="0");
  },1500);

  // After candle animation ask memories
  setTimeout(()=>{
    if(confirm("Wanna see our memories? 💕")){
      black.style.display="none";
      document.getElementById("main").style.display="block";
    }
  },3000);
}

// NO CANDLES
function noCandles(){
  alert("Are pagli 😄 Type YES!");
}

// BALLOONS
function balloons(n){
  for(let i=0;i<n;i++){
    let b=document.createElement("div");
    b.className="balloon";
    b.style.left=Math.random()*100+"%";
    b.style.background=`hsl(${Math.random()*360},70%,70%)`;
    document.body.appendChild(b);
  }
}

// PHOTO QUOTES
function showQuote(card,text){
  let q=document.createElement("div");
  q.className="quote";
  q.innerText=text;
  card.appendChild(q);
}

// ENVELOPE LETTER
function askLetter(){
  let ans=confirm("Open my letter? 💌");
  if(ans){
    alert("😘😘 OK baby, open my letter not my clothes 😂");
    document.getElementById("letterBox").style.display="block";
  }else{
    alert("😡 POP! OK Bye");
  }
}
