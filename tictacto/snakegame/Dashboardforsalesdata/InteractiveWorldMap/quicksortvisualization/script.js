let values=[];

function generateArray(){
  values=[];
  document.getElementById("array").innerHTML="";

  for(let i=0;i<20;i++){
    let value=Math.floor(Math.random()*200)+20;
    values.push(value);

    let bar=document.createElement("div");
    bar.classList.add("bar");
    bar.style.height=value+"px";

    document.getElementById("array").appendChild(bar);
  }
}

async function quickSort(){
  values.sort((a,b)=>a-b);

  let bars=document.getElementsByClassName("bar");

  for(let i=0;i<bars.length;i++){
    await new Promise(r=>setTimeout(r,100));
    bars[i].style.height=values[i]+"px";
  }
}

generateArray();