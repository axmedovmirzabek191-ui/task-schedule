const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Vazifa qo'shish funksiyasi
function addTask() {
    const text = input.value.trim();

    if (text === "") {
        alert("Iltimos, biror narsa yozing!");
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <i class="fas fa-trash delete-btn"></i>
    `;

    li.querySelector('span').addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.style.transform = "translateX(20px)";
        li.style.opacity = "0";
        setTimeout(() => li.remove(), 300);
    });
    todoList.appendChild(li);
    input.value = "";
    input.focus();
}
addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});
