async function verifyOtp() {
    const otp = document.getElementById("otp").value;
    const userId = localStorage.getItem("pendingUserId");

    const response = await fetch("http://localhost:3000/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, otp })
    });

    const result = await response.json();

    if (result.success) {
        localStorage.setItem("currentUser", JSON.stringify(result.user));

        if (result.user.role === "admin") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "main.html";
        }
        return;
    }

    alert(result.message);
}