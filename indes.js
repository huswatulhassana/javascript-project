/*
setTimeout(()=>{
    console.log("hi")
},1000)

//interval
setInterval(()=> {
    console.log("hi")
},1000)

//
let count=0
setInterval(()=> {
    if (count < 200)
        document.getElementById("counter").innerText= count++
     //console.log(count)
},100)*/

let nota = require("./indes.json")
for( let index= 1; index <nota.length; index++){
    console.log(nota[index].name)
}
