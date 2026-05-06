const socket = io("ws://localhost:3000");

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    const response = await fetch("http://127.0.0.1:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    console.log(result);

    if (result.success) {
        localStorage.setItem("pendingUserId", result.userId);
        window.location.href = "main.html";
        return;
    }

    alert(result.message);
}