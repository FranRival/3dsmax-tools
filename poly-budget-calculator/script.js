const res=document.getElementById("res");

function run(){
 let t=+target.value;
 if(!t){res.innerText="Enter value";return;}
 let budget=t==1?100000:1000000;
 res.innerText=`Poly budget: ${budget}`;
}

