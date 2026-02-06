import { saveSession } from "./storage.js";

const API = "http://localhost:3000/users";
const form = document.getElementById("login-form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let formData = new FormData(e.target);
    let data = {};

    formData.forEach((value, key) => {
        data[key] = value;
    });

    if(!data.name || !data.password){
        Swal.fire({
            title: "INCOMPLETE DATA",
            text: "Please fill all the fields",
            icon: "warning",
            timer: 2000,
            showConfirmButton: false
        });
        return;
    }

    try {
        const res = await fetch(API);
        const users = await res.json();

        const userFound = users.find(user =>
            user.username === data.name && user.password === data.password
        );

        if (userFound) {
            saveSession(userFound);

            window.location.href = "../week4/habits.html";
        } else {
            Swal.fire({
                title: "ACCESS DENIED",
                text: "Incorrect credentials",
                icon: "error",
                timer: 2000,
                showConfirmButton: false
            });
        }
    } catch (error) {
        Swal.fire({
            title: "ERROR ❌",
            text: "Server error",
            icon: "error",
            timer: 1000,
            showConfirmButton: false
        });
    }
});
