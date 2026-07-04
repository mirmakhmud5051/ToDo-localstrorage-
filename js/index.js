let input = document.getElementById("input");
let button = document.getElementById("button");
let list = document.getElementById("list");
console.log(input, button, list);

const todos = JSON.parse(localStorage.getItem("todos")) || [];

function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    let li = document.createElement("li");
    li.textContent = todo;

    let editBtn = document.createElement("button");
    editBtn.textContent = "edit";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "delete";

    deleteBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      localStorage.setItem("todos", JSON.stringify(todos));
      render();
    });

    editBtn.addEventListener("click", () => {
      input.value = todo;
      editIndex = index;
    });
    editBtn.className = 'edit'
    li.className = 'li'
    deleteBtn.className = 'delete'
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

render();

button.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) return;
  todos.push(value);
  localStorage.setItem("todos", JSON.stringify(todos));
  render();
  input.value = "";
});

editBtn.addEventListener("click", () => {
  input.value = todo;
  editIndex = index;
});

btn.addEventListener('click', () => {
  const value = input.value.trim()
  if (!value) return

  if (editIndex === null) {
    todos.push(value)

  } else{
    todos[editIndex] = value
    editIndex = null
  }
  localStorage.setItem('todos', JSON.stringify(todos))
  render()
  input.value = ''
})