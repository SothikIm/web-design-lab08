// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------
const description = document.getElementById("description");
const priority = document.getElementById("priority");
const container = document.querySelector(".container");
const viewPriority = document.getElementById("viewPriority");

function addItem() {
  // 1- Create a new task 
  // TODO
  const item = document.createElement("div");
  item.classList.add("item");
  //  2- Set the description from the text field
  // TODO
  item.textContent = description.value;

  // 3- Set the priority from select field
  // TODO
  if(priority.value === "High"){
    item.style.backgroundColor = "red";
  }else{
    item.style.backgroundColor = "grey";
  }

  // 4- Add the new object to the array
  // TODO
  tasks.push(item);

  container.appendChild(item);
  
}

function displayPriority(){
  if(tasks.length === 0){
    const result = document.createElement("p");
    result.textContent = "No tasks added";
    container.appendChild(result);
    return;
  }
  tasks.forEach(task => {
    if(task.style.backgroundColor != "red"){
      task.style.display = "none";
    }
  });
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

viewPriority.addEventListener("click", "displayPriority");
