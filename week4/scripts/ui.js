export function renderHabits(habits, handlers) {
    const pendingList = document.getElementById("pendingList");
    const progressList = document.getElementById("progressList");
    const completedList = document.getElementById("completedList");

    pendingList.innerHTML = "";
    progressList.innerHTML = "";
    completedList.innerHTML = "";

    habits.forEach(habit => {
        const card = document.createElement("div");
        card.className = "p-2 mb-2 rounded shadow border cursor-move";

        if (habit.priority === "high") card.classList.add("border-red-500");
        if (habit.priority === "medium") card.classList.add("border-yellow-500");
        if (habit.priority === "low") card.classList.add("border-green-500");

        card.textContent = `${habit.title} (${habit.frequency})`;

        card.draggable = true;
        card.dataset.id = habit.id;
        card.addEventListener("dragstart", handlers.dragStart);

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.onclick = () => handlers.editHabit(habit.id);

        const delBtn = document.createElement("button");
        delBtn.textContent = "🗑";
        delBtn.onclick = () => handlers.deleteHabit(habit.id);

        card.append(editBtn, delBtn);

        if (habit.status === "pending") pendingList.appendChild(card);
        if (habit.status === "progress") progressList.appendChild(card);
        if (habit.status === "completed") completedList.appendChild(card);
    });
}

export function updateStats(habits) {
    const stats = document.getElementById("stats");

    const total = habits.length;
    const pending = habits.filter(h => h.status === "pending").length;
    const progress = habits.filter(h => h.status === "progress").length;
    const completed = habits.filter(h => h.status === "completed").length;

    stats.textContent = `Total: ${total} | Pending: ${pending} | Progress: ${progress} | Completed: ${completed}`;
}