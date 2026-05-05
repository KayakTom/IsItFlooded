const socket = io("ws://localhost:5500");

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    const response = await fetch("http://127.0.0.1:5500/src/public/login.html", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const result = await response;
    console.log(result);

    if (result.success) {
        localStorage.setItem("pendingUserId", result.userId);
        window.location.href = "main.html";
        return;
    }

    alert(response.message);
}