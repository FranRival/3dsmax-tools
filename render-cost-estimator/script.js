const res=document.getElementById("res");

function run(){
 let h=+hours.value,r=+rate.value;
 if(!h||!r){res.innerText="Enter values";return;}
 let cost=h*r;
 res.innerText=`Estimated cost: $${cost.toFixed(2)}`;
}

