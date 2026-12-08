// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------
const description = document.getElementById("description");
const priority = document.getElementById("priority");
const container = document.querySelector(".container");
const viewPriority = document.getElementById("viewPriority");
const viewNormalTask = document.getElementById("viewNormalTask");
viewNormalTask.addEventListener("click", displayNormal);
const viewAllTasks = document.getElementById("viewAllTasks");
viewAllTasks.addEventListener("click", displayAllTasks);

function addItem() {
  // 1- Create a new task 
  const task = {};
  // TODO
  //  2- Set the description from the text field
  // TODO
  task.description = description.value;
  // 3- Set the priority from select field
  // TODO
  task.priority = priority.value === "High" ? 1 : 0;
  

  // 4- Add the new object to the array
  // TODO
  tasks.push(task);
  console.log(tasks);
  displayTask(Array(task));
}

function displayPriority(){
  container.querySelectorAll(".item").forEach(item => item.remove());
  const priorityTasks = tasks.filter(task => task.priority === 1);
  displayTask(priorityTasks);
}

function displayNormal(){
  container.querySelectorAll(".item").forEach(item => item.remove());
  const normalTasks = tasks.filter(task => task.priority === 0);
  displayTask(normalTasks);
}

function displayAllTasks(){
  container.querySelectorAll(".item").forEach(item => item.remove());
  displayTask(tasks);
}

function displayTask(tasks){
  if(container.querySelector("p")){
    container.querySelector("p").remove();
  }
  
  tasks.forEach(task => {
    const item = document.createElement("div");
    item.classList.add("item");
    item.textContent = task.description;
    if(task.priority === 1){
      item.style.backgroundColor = "red";
    }else{
      item.style.backgroundColor = "grey";
    }
    container.appendChild(item);
  })
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

viewPriority.addEventListener("click", displayPriority);
