function toMain(){
    location.href = "tuto.html"
}

function changeCol(){
    const el = document.getElementById("bod");
    if(el.classList.contains("bodColour1")){
        el.classList.replace("bodColour1", "bodColour2");
    } else {el.classList.replace("bodColour2", "bodColour1");}
}

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    console.log("Elements grabbed");

    const response = await fetch("http://127.0.0.1:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    console.log(response);

    const result = await response.json();
    console.log(result.success);

    if (result.success) {
        localStorage.setItem("pendingUserId", result.userId);
        console.log(localStorage);
        window.location.href = "main.html";
        return;
    }

    console.log("alert?");
    alert(result.message);
}