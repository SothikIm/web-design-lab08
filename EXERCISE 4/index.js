// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

if(localStorage.getItem("chance") === null || Number(localStorage.getItem("chance")) === 0){
  localStorage.setItem("chance", 3);
}
let chance = Number(localStorage.getItem("chance"));

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
// passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  lostView.style.display = "none";
  passwordView.style.display = "block";
}

function showWin() {
  // You can use this function to dispaly the Win View
  passwordView.style.display = "none";
  wonView.style.display = "block";
}
function showLost() {
    // You can use this function to dispaly the Lost View
  passwordView.style.display = "none";
  lostView.style.display = "block";
  chance--;
  localStorage.chance = chance;
  if(chance === 1){
    tryAgainButton.textContent = `try again! (${chance}` + " chance left)";
  }else if(chance > 1 && chance < 3){
    tryAgainButton.textContent = `try again! (${chance}` + " chances left)";
  }else{
    tryAgainButton.style.display = "none";
  }
}

 
function handleCheck() {
     // Manage your logic when the button is pressed
  if(Number(passwordInput.value) !== SECRET_CODE){
    showLost();
  }else{
    showWin();
  }
}

// MAIN   ---------------------------------------------------------
// checkButton.addEventListener("click", handleCheck);
