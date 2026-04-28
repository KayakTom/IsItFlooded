async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const response = await fetch("login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (result.success) {
        localStorage.setItem("currentUser", JSON.stringify(result.user));
        window.location.href = "main.html";
    } else {
        alert(result.message);
    }
}