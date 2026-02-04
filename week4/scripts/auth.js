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
            title: "INCOMPLETE DATA ❌",
            text: "Reason: please fill all the fields",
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
        user.name === data.name && user.password === data.password
    );


    if (userFound) {
        localStorage.setItem("currentUser", JSON.stringify(userFound));
        window.location.href = "../habits.html";
    } else {
        Swal.fire({
            title: "ACCESS DENIED ❌",
            text: "Reason: incorrect credentials",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
    } catch (error) {
        console.error("Error fetching users:", error);
        Swal.fire({
            title: "ERROR ❌",
            text: "Reason: unable to connect to the server",
            icon: "error",
            timer: 1000,
            showConfirmButton: false
        });
    }
});