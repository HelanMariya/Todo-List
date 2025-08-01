const todoList = document.getElementById('todo-list');
const todoInput = document.getElementById('todo-input');

function showTodo() {
  document.getElementById('todo-section').style.display = 'block';
  if (todoList.children.length === 0) {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then(res => res.json())
      .then(data => data.forEach(todo => renderTodo(todo)));
  }
}

function addTodo() {
  const task = todoInput.value.trim();
  if (!task) return;

  const newTodo = { id: Date.now(), title: task, completed: false };
  renderTodo(newTodo);
  todoInput.value = '';
}

function renderTodo(todo) {
  const li = document.createElement('li');
  li.className = todo.completed ? 'completed' : '';
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${todo.title}</span>
    <div>
      <button onclick="toggleComplete(this.parentElement.parentElement.querySelector('span'))">✔</button>
      <button onclick="deleteTodo(this)">🗑</button>
    </div>
  `;
  todoList.appendChild(li);
}

function toggleComplete(span) {
  span.classList.toggle('completed');
  span.parentElement.classList.toggle('completed');
}

function deleteTodo(btn) {
  btn.closest('li').remove();
}
