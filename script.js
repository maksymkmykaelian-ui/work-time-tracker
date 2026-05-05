let tasks = [];

function addTask() {
    const taskNameInput = document.getElementById('taskName');
    const startTimeInput = document.getElementById('startTime');
    const endTimeInput = document.getElementById('endTime');
    
    const name = taskNameInput.value;
    const start = startTimeInput.value;
    const end = endTimeInput.value;

    // Перевірка на порожні поля
    if (!name || !start || !end) {
        alert("Будь ласка, заповніть усі поля");
        return;
    }

    // Розрахунок тривалості в хвилинах
    const duration = calculateDuration(start, end);

    if (duration < 0) {
        alert("Час завершення не може бути раніше часу початку");
        return;
    }

    // Створення об'єкта задачі
    const task = {
        id: Date.now(),
        name: name,
        start: start,
        end: end,
        duration: duration
    };

    tasks.push(task);
    renderTasks();
    updateTotalTime();

    // Очищення полів після додавання
    taskNameInput.value = '';
    startTimeInput.value = '';
    endTimeInput.value = '';
}

function calculateDuration(start, end) {
    const [startHours, startMinutes] = start.split(':').map(Number);
    const [endHours, endMinutes] = end.split(':').map(Number);

    const startTotalMinutes = startHours * 60 + startMinutes;
    const endTotalMinutes = endHours * 60 + endMinutes;

    return endTotalMinutes - startTotalMinutes;
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
    updateTotalTime();
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const hours = Math.floor(task.duration / 60);
        const minutes = task.duration % 60;

        const li = document.createElement('li');
        li.innerHTML = `
            <div>
                <strong>${task.name}</strong><br>
                <span>${task.start} - ${task.end} (${hours}г ${minutes}хв)</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Видалити</button>
        `;
        taskList.appendChild(li);
    });
}

function updateTotalTime() {
    const totalMinutes = tasks.reduce((sum, task) => sum + task.duration, 0);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    document.getElementById('totalTime').innerText = 
        `Загальний час: ${hours} годин ${minutes} хвилин`;
}