import { getHabits, saveHabits, getSession, clearSession } from "./storage.js";
import { renderHabits, updateStats } from "./ui.js";
import { getUserFromApi, saveUserToApi } from "./api.js";

// Get current user from session
const currentUser = getSession();
if (!currentUser) location.href = "../index.html";

// Welcome
document.getElementById("welcome").textContent = `Hello, ${currentUser.username}`;

// DOM
const habitForm = document.getElementById("habitForm");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const frequencyInput = document.getElementById("frequency");

let habits = getHabits(currentUser.id);
let draggedHabitId = null;

// Load habits from API
(async () => {
    try {
        const apiUser = await getUserFromApi(currentUser.id);
        if (apiUser.tasks) {
            habits = apiUser.tasks;
            saveHabits(currentUser.id, habits);
            draw();
        }
    } catch (err) {
        console.error(err);
    }
})();

// ADD HABIT
habitForm.addEventListener("submit", async e => {
    e.preventDefault();

    if (!titleInput.value.trim()) return;

    const habit = {
        id: Date.now(),
        title: titleInput.value,
        priority: priorityInput.value,
        frequency: frequencyInput.value,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    habits.push(habit);
    saveHabits(currentUser.id, habits);

    const apiUser = await getUserFromApi(currentUser.id);
    apiUser.tasks.push(habit);
    await saveUserToApi(apiUser);

    draw();
    habitForm.reset();
});

// EDIT
function editHabit(id) {
    const habit = habits.find(h => h.id === id);
    const newTitle = prompt("Edit habit", habit.title);
    if (!newTitle) return;

    habit.title = newTitle;
    saveHabits(currentUser.id, habits);
    updateHabitInApi(habit);
    draw();
}

// DELETE
async function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    saveHabits(currentUser.id, habits);

    const apiUser = await getUserFromApi(currentUser.id);
    apiUser.tasks = apiUser.tasks.filter(h => h.id !== id);
    await saveUserToApi(apiUser);

    draw();
}

// DRAG
function dragStart(e) {
    draggedHabitId = Number(e.target.dataset.id);
}

// DROP
async function dropHabit(e) {
    e.preventDefault();
    const columnId = e.currentTarget.id;

    let newStatus = "pending";
    if (columnId === "progressList") newStatus = "progress";
    if (columnId === "completedList") newStatus = "completed";

    const habit = habits.find(h => h.id === draggedHabitId);
    if (!habit) return;

    habit.status = newStatus;
    saveHabits(currentUser.id, habits);
    await updateHabitInApi(habit);
    draw();
}

// UPDATE API
async function updateHabitInApi(habit) {
    const apiUser = await getUserFromApi(currentUser.id);
    const apiHabit = apiUser.tasks.find(h => h.id === habit.id);

    if (apiHabit) Object.assign(apiHabit, habit);

    await saveUserToApi(apiUser);
}

// LOGOUT
function logout() {
    clearSession();
    location.href = "../week4/index.html";
}
window.logout = logout;

// DROP COLUMNS
["pendingList", "progressList", "completedList"].forEach(id => {
    const col = document.getElementById(id);
    col.addEventListener("dragover", e => e.preventDefault());
    col.addEventListener("drop", dropHabit);
});

// DRAW
function draw() {
    renderHabits(habits, { editHabit, deleteHabit, dragStart });
    updateStats(habits);
}

draw();
