const task = document.getElementById("write");
const addbutton = document.getElementById("btn");
const todolist = document.getElementById("todo-list");
function addElement() {
  const inputvalue = task.value;
  let str = inputvalue;
  const inputDiv = document.createElement("div");
  inputDiv.innerHTML = `<input type="checkbox" class="todo-checkbox"/> ${str} <button class="rem">remove</button>`;
  todolist.appendChild(inputDiv);
  const rembtn = inputDiv.querySelector(".rem");

  rembtn.addEventListener("click", function () {
    todolist.removeChild(inputDiv);
  });

  const todoCheckbox = inputDiv.querySelector(".todo-checkbox");

  todoCheckbox.addEventListener("change", function () {
    inputDiv.classList.toggle("test");
  });

  task.value = "";
}
addbutton.addEventListener("click", addElement);
addEventListener("keydown", function (e) {
  if (e.key === "Enter") addElement();
});
