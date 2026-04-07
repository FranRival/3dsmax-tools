const res=document.getElementById("res");

function run(){
 let o=+objects.value;
 if(!o){res.innerText="Enter value";return;}
 res.innerText=o>1000?"Scene too heavy":"Scene optimized";
}

