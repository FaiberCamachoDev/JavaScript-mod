export function saveHabits(userId, habits) {
    localStorage.setItem(`habits_${userId}`, JSON.stringify(habits));
}

export function getHabits(userId) {
    return JSON.parse(localStorage.getItem(`habits_${userId}`)) || [];
}

export function saveSession(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

export function getSession() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

export function clearSession() {
    localStorage.removeItem("currentUser");
}