const API = "http://localhost:3000/users";

// GET user
export async function getUserFromApi(id) {
    const res = await fetch(`${API}/${id}`);
    return await res.json();
}

// SAVE user 
export async function saveUserToApi(user) {
    await fetch(`${API}/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });
}
