const res=document.getElementById("res");

function run(){
 let q=+quality.value;
 if(!q){res.innerText="Enter value";return;}
 let samples=q*16;
 res.innerText=`Recommended samples: ${samples}`;
}

