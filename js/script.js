// First Screen Start 
let firstInput = document.getElementById("firstInput");
let firstBtn = document.getElementById("firstBtn");
let firstScreen = document.getElementById("firstScreen");
let firstError = document.getElementById("firstError");
// First Screen End 


// Second Screen Start 
let secondScreen = document.getElementById("secondScreen");
let secondInput = document.getElementById("secondInput");
let secondBtn = document.getElementById("secondBtn");
let secondError = document.getElementById("secondError");
let secondTitle = document.getElementById("secondTitle");
// Second Screen End 


// Third Screen Start 
let thirdScreen = document.getElementById("thirdScreen");
let thirdInput = document.getElementById("thirdInput");
let thirdBtn = document.getElementById("thirdBtn");
let thirdError = document.getElementById("thirdError");
let thirdTitle = document.getElementById("thirdTitle");

// Third Screen End 

// Fouth Screen Start 
let fourthScreen = document.getElementById("fourthScreen");
let fourthInput = document.getElementById("fourthInput");
let fourthBtn = document.getElementById("fourthBtn");
let fourthError = document.getElementById("fourthError");
let fourthTitle = document.getElementById("fourthTitle");
// Fouth Screen End 




let FifththBtn = document.getElementById("FifththBtn")

FifththBtn.addEventListener("click", function name(params) {
    resultPage.style.display = "none"
    firstScreen.style.display = "block"

})







// First Screen Function Start 
firstBtn.addEventListener("click", () => {
  if (firstInput.value == "") {
    firstError.style.display = "block";
  } else {
    firstScreen.style.display = "none";

    secondScreen.style.display = "block";

    secondTitle.innerHTML = `Player-1-${firstInput.value}`;
  }
});
// First Screen Function End 



// Second Screen Function Start 
secondBtn.addEventListener("click", function name(params) {
    if (secondInput.value == "") {
        secondError.style.display = "block"
    }
    else{
        secondScreen.style.display = "none"
        thirdScreen.style.display = "block"
    }
})
// Second Screen Function End 

// Third Screen Function Start 
thirdBtn.addEventListener("click", function name(params) {
    if (thirdInput.value == "") {
        thirdError.style.display = "block"
    }
    else{
        thirdScreen.style.display = "none"
        fourthScreen.style.display = "block"
        fourthTitle.innerHTML = `Player-2-${thirdInput.value}`

    }
})
// Third Screen Function End 

// Fourth Screen Function Start 
fourthBtn.addEventListener("click", function name(params) {
    if (fourthInput.value == "") {
        fourthError.style.display = "block"
    }
    else  if (fourthInput.value == secondInput.value) {
        fourthScreen.style.display = "none"
        resultPage.style.display = "block"
        resultText.innerHTML =`Congratulation! ${thirdInput.value} You Won.`
    } else {
        fourthError.innerHTML = `Your guess is wrong. Try Again.`;
        sBtn.style.display ="block"
    }
})
// Fourth Screen Function End 

let sBtn = document.getElementById("sBtn")
sBtn.addEventListener("click", function name(params) {
    if (fourthError.innerHTML = `Your guess is wrong. Try Again.`) {
        fourthScreen.style.display = "none"
        firstScreen.style.display = "block"
    }
})