//---------------------------DOM-------------------------


// ------->getElementsByTagName -->Array

// let headingOne = document.getElementsByTagName("h1")

// console.log(headingOne);
// console.log(headingOne[0]);
// console.log(headingOne[1]);

// // headingOne.style.color = "red"-->Wrong way gives error

// headingOne[0].style.color = "orange"




// getElementById()-->single


// let headingTwo = document.getElementById("abhi")
// console.log(headingTwo);

// headingTwo.style.color = "orange"
// headingTwo.style.backgroundColor="blue"
// headingTwo.style.fontSize="90px"




// ----getElementsByClassName()


// let headingThree = document.getElementsByClassName("one")
// console.log(headingThree);


// for(let item of headingThree){
//     // item.style.color = "orange"
//     // item.style.backgroundColor = "blue"


//     item.style.cssText = `
//     color:red;
//     background-color:green;
//     font-size:50px
//     `

// }





// ---QuerySelector()-->Single


// let ele = document.querySelector("h1")
// let ele1 = document.querySelector("#abhi")
// let ele2 = document.querySelector(".one")

// console.log(ele,ele1,ele2);


// ---QuerySelectorAll()-->Array



// let ele = document.querySelectorAll("h1")
// let ele1 = document.querySelectorAll("#abhi")
// let ele2 = document.querySelectorAll(".one")

// console.log(ele,ele1,ele2);



