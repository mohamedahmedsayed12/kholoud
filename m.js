function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email && password) {
        window.location.href = "n.html";
    } else {
        alert("Please enter email and password ❤️");
    }
}
