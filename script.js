
// // // function any() {
// // //     let Number = Math.floor(Math.random() * 6)+ 1 ;
// // //     document.getElementById("one").innerText = Number;
// // // }
// // const clearbtn= document.getElementById("clearbtn");
// // let rollCount = 1;

// // function any() {

// //    let  num = Math.floor(Math.random() * 6) + 1;

// //     document.getElementById("one").innerText = num;

// //    let khali = document.getElementById("erase");

// //     if (khali) {
// //         khali.style.display = "none";
// //     }

// //     document.getElementById("history").innerHTML +=
// //       "<div class='history-item'>🎲Roll " +rollCount +  " : " + num +"</div>";

// //   rollCount++;
// // }
// // // clearbtn.addEventListener("click", function() {
// // //     document.getElementById("history").innerHTML = "";   
// // // });
// // function clearhistory(){
// //     document.getElementById("history").innerHTML = "";
// // }
// // function clearhistory(){
// //     document.getElementById("history").innerHTML =
// //     "<p id='erase'>no content here.!</p>";
// // };
// // const clearbtn = document.getElementById("clearbtn");

// // let rollCount = 1;
// // let diceCount = 1;

// // function selectDice(num){
// //     diceCount = num;
// // }

// // function any() {

// //     let pasa = document.querySelector(".pasa");

  
// //     pasa.innerHTML = "";

// //     let historyNumbers = "";
// //     let sum = 0;

// //     for(let i = 0; i < diceCount; i++){

// //         let num = Math.floor(Math.random() * 6) + 1;

// //         pasa.innerHTML +=
// //         "<div class='dice'>" + num + "</div>";

// //         historyNumbers += num + " "+" | ";
// //         sum += num;
// //     }

// //     let khali = document.getElementById("erase");

// //     if (khali) {
// //         khali.style.display = "none";
// //     }
// //     document.getElementById("history").innerHTML +=
// //       "<div class='history-item'>🎲 Roll " +
// //       rollCount +
// //       " = " +
// //      historyNumbers +
// // " Total : " +
// // sum + 
// //     "</div>";

// //     rollCount++;
// // }

// // function clearhistory(){
// //     document.getElementById("history").innerHTML =
// //     "<p id='erase'>no content here.!</p>";
// //     localStorage.clear();
// // }
// let savedData = localStorage.getItem("history");

// if(savedData){
//     document.getElementById("history").innerHTML = savedData;
// }

// let rollCount = 1;
// let diceCount = 1;

// function selectDice(num){
//     diceCount = num;
// }

// function any() {

//     let pasa = document.querySelector(".pasa");

//     pasa.innerHTML = "";

//     let historyNumbers = "";
//     let sum = 0;

//     for(let i = 0; i < diceCount; i++){

//         let num = Math.floor(Math.random() * 6) + 1;

//         pasa.innerHTML +=
//         "<div class='dice'>" + num + "</div>";

//         historyNumbers += num + " | ";
//         sum += num;
//     }

//     let khali = document.getElementById("erase");

//     if (khali) {
//         khali.style.display = "none";
//     }

//     document.getElementById("history").innerHTML +=
//       "<div class='history-item'>🎲 Roll " +
//       rollCount +
//       " = " +
//       historyNumbers +
//       " Total : " +
//       sum +
//       "</div>";

//     localStorage.setItem( "history", document.getElementById("history").innerHTML );

//     rollCount++;
// }

// function clearhistory(){

//     document.getElementById("history").innerHTML =
//     "<p id='erase'>no content here.!</p>";
// // localstorage.clear();
//     localStorage.removeItem("history");
// }
let savedData = localStorage.getItem("history");

if(savedData){
    document.getElementById("history").innerHTML = savedData;
}

let rollCount = 1;
let diceCount = 1;

function selectDice(num){
    diceCount = num;
}

function getDiceFace(num){

const faces = {
1: `
<div class="face face1">
  <span class="dot"></span>
</div>
`,

2: `
<div class="face face2">
  <span class="dot"></span>
  <span class="dot"></span>
</div>
`,

3: `
<div class="face face3">
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
</div>
`,

4: `
<div class="face face4">
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
</div>
`,

5: `
<div class="face face5">
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
</div>
`,

6: `
<div class="face face6">
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
  <span class="dot"></span>
</div>
`
};

return faces[num];
}

function any() {

    let pasa = document.querySelector(".pasa");
    pasa.innerHTML = "";

    let historyNumbers = "";
    let sum = 0;

    for(let i = 0; i < diceCount; i++){

        let num = Math.floor(Math.random() * 6) + 1;

        pasa.innerHTML += `
            <div class="dice">
                ${getDiceFace(num)}
            </div>
        `;

        historyNumbers += num + " | ";
        sum += num;
    }

    let khali = document.getElementById("erase");

    if(khali){
        khali.style.display = "none";
    }

    document.getElementById("history").innerHTML +=
    `<div class="history-item">
        🎲 Roll ${rollCount} = ${historyNumbers} Total : ${sum}
    </div>`;

    localStorage.setItem(
        "history",
        document.getElementById("history").innerHTML
    );

    rollCount++;
}

function clearhistory(){

    document.getElementById("history").innerHTML =
    "<p id='erase'>no content here.!</p>";

    localStorage.removeItem("history");
}