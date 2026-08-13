//Id target

let a=document.getElementById("India")
a.style.backgroundColor="Orange"

//Class target

let b=document.getElementsByClassName("indian")


//All class aaply style that reason Use Loop

for(let i=0;i<b.length;i++){
    b[0].style.color="orange"
    b[1].style.color="white"
    b[2].style.color="Green"

    //All target once
    b[i].style.backgroundColor="Black"
}


// let c=document.div.getElementsByClassName("ind")
// let d=document.getelementBytagName("div")

// for(let i=0;i<c.length;i++){
//     c[0].style.color="Orange"
//     c[1].style.color="White"
//     c[2].style.color="Green"

// }
// d.style.backgroundColor="Black"