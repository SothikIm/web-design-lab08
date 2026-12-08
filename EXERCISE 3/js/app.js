const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  const color = randomColor();
   
  // 2 - Set card text
  const card = document.createElement("div");
  card.classList.add("card");
  card.style.backgroundColor = color;
  const desciption = document.createElement("p");
  desciption.textContent = "Hello";
  card.appendChild(desciption);
  // 3 - Set card footer
  const footer = document.createElement("div");
  const button = document.createElement("button");
  button.textContent = "remove card";
  footer.classList.add("card-footer");
  footer.appendChild(button);
  card.appendChild(footer);
  //  4 - Manage footer button
  button.addEventListener("click", () => {
    card.remove();
  })

  // 5 - Add card to containers
  const container = document.querySelector(".container");
  container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);