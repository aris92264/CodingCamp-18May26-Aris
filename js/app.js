// --- DOM ELEMENTS ---
const timeDisplay = document.getElementById('time-display');
const dateDisplay = document.getElementById('date-display');
const greetingText = document.getElementById('greeting-text');
const nameDisplay = document.getElementById('name-display');
const themeToggleBtn = document.getElementById('theme-toggle-btn');

// --- 1. GREETING & REAL-TIME CLOCK ---
function updateClock() {
    const now = new Date();
    timeDisplay.textContent = now.toLocaleTimeString('id-ID');
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString('id-ID', options);

    const hours = now.getHours();
    let greeting = "Selamat Malam";
    if (hours >= 5 && hours < 11) greeting = "Selamat Pagi";
    else if (hours >= 11 && hours < 15) greeting = "Selamat Siang";
    else if (hours >= 15 && hours < 18) greeting = "Selamat Sore";

    greetingText.childNodes[0].textContent = `${greeting}, `;
}
setInterval(updateClock, 1000);
updateClock();

// Save Custom Name
nameDisplay.textContent = localStorage.getItem('customName') || '[Klik untuk isi nama]';
nameDisplay.addEventListener('blur', () => {
    localStorage.setItem('customName', nameDisplay.textContent);
});

// --- 2. FOCUS TIMER (POMODORO) ---
let timerInterval;
let timeLeft = 25 * 60;

const countdownDisplay = document.getElementById('countdown-display');
const startBtn = document.getElementById('start-timer-btn');
const stopBtn = document.getElementById('stop-timer-btn');
const resetBtn = document.getElementById('reset-timer-btn');

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const seconds = (timeLeft % 60).toString().padStart(2, '0');
    countdownDisplay.textContent = `${minutes}:${seconds}`;
}

startBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            alert("Waktu fokus selesai! Istirahat sejenak.");
            timeLeft = 25 * 60;
            updateTimerDisplay();
        }
    }, 1000);
});

stopBtn.addEventListener('click', () => clearInterval(timerInterval));
resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timeLeft = 25 * 60;
    updateTimerDisplay();
});

// --- 3. TO-DO LIST (WITH LOCAL STORAGE & DUPLICATE PREVENT) ---
let todos = JSON.parse(localStorage.getItem('todos')) || [];
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoListContainer = document.getElementById('todo-list-container');
const errorMessage = document.getElementById('error-message');

function renderTodos() {
    todoListContainer.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="${todo.done ? 'done' : ''}" style="cursor:pointer;">${todo.text}</span>
            <button class="btn-danger" style="padding:2px 8px;">X</button>
        `;
        
        // Toggle Done status
        li.querySelector('span').addEventListener('click', () => {
            todos[index].done = !todos[index].done;
            saveAndRenderTodos();
        });

        // Delete Task
        li.querySelector('button').addEventListener('click', () => {
            todos.splice(index, 1);
            saveAndRenderTodos();
        });

        todoListContainer.appendChild(li);
    });
}

function saveAndRenderTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();

    // Challenge: Prevent Duplicate
    const isDuplicate = todos.some(todo => todo.text.toLowerCase() === taskText.toLowerCase());
    if (isDuplicate) {
        errorMessage.style.display = 'block';
        return;
    }

    errorMessage.style.display = 'none';
    todos.push({ text: taskText, done: false });
    todoInput.value = '';
    saveAndRenderTodos();
});
renderTodos();

// --- 4. QUICK LINKS (WITH LOCAL STORAGE) ---
let links = JSON.parse(localStorage.getItem('quickLinks')) || [];
const linkForm = document.getElementById('link-form');
const linkNameInput = document.getElementById('link-name-input');
const linkUrlInput = document.getElementById('link-url-input');
const linksContainer = document.getElementById('links-container');

function renderLinks() {
    linksContainer.innerHTML = '';
    links.forEach((link, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'link-btn-wrapper';
        wrapper.innerHTML = `
            <a href="${link.url}" target="_blank" class="link-anchor">${link.name}</a>
            <button class="delete-link-btn">x</button>
        `;
        wrapper.querySelector('.delete-link-btn').addEventListener('click', () => {
            links.splice(index, 1);
            saveAndRenderLinks();
        });
        linksContainer.appendChild(wrapper);
    });
}

function saveAndRenderLinks() {
    localStorage.setItem('quickLinks', JSON.stringify(links));
    renderLinks();
}

linkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    links.push({ name: linkNameInput.value, url: linkUrlInput.value });
    linkNameInput.value = '';
    linkUrlInput.value = '';
    saveAndRenderLinks();
});
renderLinks();

// --- 5. CHALLENGE: LIGHT / DARK MODE ---
const currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);
themeToggleBtn.textContent = currentTheme === 'dark' ? 'Toggle Light Mode' : 'Toggle Dark Mode';

themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggleBtn.textContent = newTheme === 'dark' ? 'Toggle Light Mode' : 'Toggle Dark Mode';
});