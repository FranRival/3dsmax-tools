const res=document.getElementById("res");

function run(){
 let list=plugins.value.split("\n").filter(x=>x);
 let duplicates=list.length-new Set(list).size;
 res.innerText=duplicates>0?"Conflict detected":"No conflicts";
}

