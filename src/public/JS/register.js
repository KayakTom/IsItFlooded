async function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const response = await fetch("http://127.0.0.1:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    });

    const result = await response.json();

    if (result.success) {
        alert("Account created!");
        window.location.href = "login.html";
    } else {
        alert(result.message);
    }
}

function changeCol(){
    const el = document.getElementById("bod");
    if(el.classList.contains("bodColour1")){
        el.classList.replace("bodColour1", "bodColour2");
    } else {el.classList.replace("bodColour2", "bodColour1");}
}