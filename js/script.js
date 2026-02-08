/* --- BÀI 1: CAROUSEL LOGIC --- */
let currentIndex = 0;
const slides = document.querySelectorAll('.slide-img');

function updateSlide() {
    const track = document.querySelector('.carousel-slide');
    if (track) track.style.transform = `translateX(${-currentIndex * 100}%)`;
}

function changeSlide(direction) {
    if (slides.length === 0) return;
    // Xử lý index xoay vòng bằng modulo để tránh ngoài giới hạn
    currentIndex = (currentIndex + direction + slides.length) % slides.length;
    updateSlide();
}

// Tự động chuyển sau 3 giây
let autoSlide = setInterval(() => changeSlide(1), 3000);

/* --- BÀI 2: TO-DO LIST LOGIC (LocalStorage & Grid) --- */
let todos = JSON.parse(localStorage.getItem('myTodoList')) || [];

function renderTodo() {
    const listContainer = document.getElementById('todoList');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    todos.forEach((task, index) => {
        listContainer.innerHTML += `
            <div class="todo-text">${task}</div>
            <button class="btn-action btn-edit" onclick="editTodo(${index})">Sửa</button>
            <button class="btn-action btn-delete" onclick="deleteTodo(${index})">Xóa</button>
        `;
    });
    localStorage.setItem('myTodoList', JSON.stringify(todos));
}

function addTodo() {
    const input = document.getElementById('todoInput');
    if (input.value.trim() !== "") {
        todos.push(input.value.trim());
        input.value = '';
        renderTodo();
    }
}

function deleteTodo(index) {
    if(confirm("Xóa việc này nhé?")) {
        todos.splice(index, 1);
        renderTodo();
    }
}

function editTodo(index) {
    const newVal = prompt("Cập nhật công việc:", todos[index]);
    if (newVal !== null && newVal.trim() !== "") {
        todos[index] = newVal.trim();
        renderTodo();
    }
}

/* --- BÀI 3: GAME ĐOÁN SỐ (1-100) --- */
// Tạo số ngẫu nhiên khi load trang
const luckyNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    const userGuess = parseInt(document.getElementById('guessInput').value);
    const feedback = document.getElementById('feedback');
    
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        feedback.innerText = "Lỗi: Nhập số từ 1 đến 100 thôi!";
        return;
    }

    attempts++;
    document.getElementById('attemptCount').innerText = attempts;

    if (userGuess === luckyNumber) {
        feedback.innerHTML = "<span style='color:green'>Chúc mừng! Bạn đã đoán đúng!</span>";
        document.getElementById('firework').classList.remove('hidden');
    } else {
        feedback.innerText = userGuess > luckyNumber ? "Hơi cao rồi, thấp xuống tí!" : "Thấp quá, tăng lên đi!";
    }
}

// Chạy render khi trang To-do List được load
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('todoList')) renderTodo();
});