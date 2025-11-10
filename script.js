let x=document.getElementById("main")
let arr = [
  "abhishek.jpeg",
  "bumrah.jpeg",
  "dhoni.jpeg",
  "hardik.jpeg",
  "kholi.jpeg",
  "kuldeep.jpeg",
  "rahul.jpeg",
  "shubhamn.jpeg",
  "suryakumar.jpeg",
  "rishabh.jpeg",
  "rohit.jpeg"
];
let s=""
for(let i=0;i<50;i++){
    let r=Math.floor(Math.random()*11)
    s+=`<div class="card">
   <img src="${arr[r]}" >
        </div>`
}
x.innerHTML=s;
