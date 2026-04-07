const res=document.getElementById("res");

function run(){
 let t=+textures.value,r=+resolution.value;
 if(!t||!r){res.innerText="Enter values";return;}
 let load=t*r;
 res.innerText=`Texture load score: ${load}`;
}

