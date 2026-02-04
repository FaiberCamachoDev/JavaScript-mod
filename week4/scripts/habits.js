import { getHabits, saveHabits, getSession, clearSession } from "./storage.js";
import { renderHabits, updateStats } from "./ui.js";
import { getUserFromApi, saveUserToApi } from "./api.js";

// Get current user from session
const currentUser = getSession();
if (!currentUser) location.href = "index.html";

// Welcome message
document.getElementById("welcome").textContent = `Hello, ${currentUser.name || currentUser.username}`;

// DOM
const habitForm = document.getElementById("habitForm");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const frequencyInput = document.getElementById("frequency");

// Load habits from localStorage
let habits = getHabits(currentUser.id);
let draggedHabitId = null;

// Load habits from API and merge with local
try {
    const apiUser = await getUserFromApi(currentUser.id);
    if (apiUser.tasks) {
        habits = apiUser.tasks;
        saveHabits(currentUser.id, habits);
        console.log("Habits loaded from API:", habits);
    }
    } catch (err) {
    console.error("Error loading from API:", err);
}

// Add habit
habitForm.addEventListener("submit", async e => {
    e.preventDefault();

    if (titleInput.value.trim() === "") {
    alert("Title is required");
    return;
    }

    const habit = {
    id: Date.now(),
    title: titleInput.value,
    priority: priorityInput.value,
    frequency: frequencyInput.value,
    status: "pending",
    createdAt: new Date().toISOString()
    };

  // Save local
    habits.push(habit);
    saveHabits(currentUser.id, habits);

  // Save API
    try {
        const apiUser = await getUserFromApi(currentUser.id);
        apiUser.tasks.push(habit);
        await saveUserToApi(apiUser);
        console.log("Habit saved to API:", habit);
    } catch (err) {
        console.error("Error saving to API:", err);
    }

    draw();
    habitForm.reset();
});

// edit habit
function editHabit(id) {
    const habit = habits.find(h => h.id === id);
    const newTitle = prompt("Edit habit", habit.title);

    if (!newTitle) return;

    habit.title = newTitle;

    saveHabits(currentUser.id, habits);

    updateHabitInApi(habit);
    draw();
}

//  delete habit 
async function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    saveHabits(currentUser.id, habits);

    try {
        const apiUser = await getUserFromApi(currentUser.id);
        apiUser.tasks = apiUser.tasks.filter(h => h.id !== id);
        await saveUserToApi(apiUser);
        console.log("Habit deleted from API:", id);
    } catch (err) {
        console.error("Error deleting from API:", err);
    }

    draw();
}

// Drag
function dragStart(e) {
    draggedHabitId = e.target.dataset.id;
}

// Drop 
async function dropHabit(e) {
    e.preventDefault();
    const columnId = e.currentTarget.id;

    let newStatus = "pending";
    if (columnId === "progressList") newStatus = "progress";
    if (columnId === "completedList") newStatus = "completed";

    const habit = habits.find(h => h.id == draggedHabitId);
    habit.status = newStatus;

    saveHabits(currentUser.id, habits);

    await updateHabitInApi(habit);
    draw();
}

//  update habit in API
async function updateHabitInApi(habit) {
    try {
        const apiUser = await getUserFromApi(currentUser.id);
        const apiHabit = apiUser.tasks.find(h => h.id === habit.id);
        if (apiHabit) {
        apiHabit.title = habit.title;
        apiHabit.status = habit.status;
        apiHabit.priority = habit.priority;
        apiHabit.frequency = habit.frequency;
        }
        await saveUserToApi(apiUser);
        console.log("Habit updated in API:", habit);
    } catch (err) {
        console.error("Error updating API:", err);
    }
}

// LOGOUT
function logout() {
  clearSession();
  location.href = "index.html";
}
window.logout = logout;

// DROP COLUMNS
const columns = ["pendingList", "progressList", "completedList"];
columns.forEach(id => {
  const col = document.getElementById(id);
  col.addEventListener("dragover", e => e.preventDefault());
  col.addEventListener("drop", dropHabit);
});

// DRAW
function draw() {
  renderHabits(habits, { editHabit, deleteHabit, dragStart });
  updateStats(habits);
}

// INIT
draw();
