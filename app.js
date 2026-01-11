const authContainer = document.getElementById('auth-container');
const dashContainer = document.getElementById('dashboard-container');
const signupForm = document.getElementById('signup-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];


signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    localStorage.setItem('currentUser', user);
    showDashboard(user);
});

function showDashboard(user) {
    authContainer.classList.add('hidden');
    dashContainer.classList.remove('hidden');
    document.getElementById('user-display').innerText = user;
    renderTasks();
}


document.getElementById('add-btn').addEventListener('click', () => {
    if (todoInput.value === "") {
        return 
    };
    const newTask = { id: Date.now(), text: todoInput.value, completed: false };
    tasks.push(newTask);
    saveAndRender();
    todoInput.value = "";
});


function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span onclick="toggleTask(${task.id})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        todoList.appendChild(li);
    });
    updateStats();
}


window.toggleTask = (id) => {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    saveAndRender();
};


window.deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
};


function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function updateStats() {
    document.getElementById('total-count').innerText = tasks.length;
    document.getElementById('done-count').innerText = tasks.filter(t => t.completed).length;
}

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    location.reload();
});