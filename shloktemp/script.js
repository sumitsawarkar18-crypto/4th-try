const themeToggle = document.getElementById('themeToggle');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');

// Update the remaining task count
function updateCounter() {
  const total = taskList.querySelectorAll('li:not(.completed)').length;
  taskCounter.textContent = `${total} ${total === 1 ? 'task' : 'tasks'} remaining`;
}

// Toggle Dark/Light Mode
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
});

// Add New Task
function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  const li = document.createElement('li');
  li.setAttribute('onclick', 'toggleComplete(this)');
  li.innerHTML = `
    <span>${text}</span>
    <button class="delete-btn" onclick="removeTask(event, this)">✕</button>
  `;
  
  taskList.appendChild(li);
  taskInput.value = '';
  updateCounter();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// Mark Task as Completed
function toggleComplete(item) {
  item.classList.toggle('completed');
  updateCounter();
}

// Remove Task
function removeTask(event, button) {
  event.stopPropagation(); // Prevents triggering toggleComplete when clicking delete
  button.parentElement.remove();
  updateCounter();
}
