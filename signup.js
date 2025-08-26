document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "signup.php", true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.onload = function () {
        if (xhr.status === 200) {
            if (xhr.responseText.trim() === "") {
                // Show success message before redirect
                alert("Account created successfully!");
                setTimeout(() => {
                    window.location.href = "index.html";
                }, 100); // Slight delay after showing alert
            } else {
                alert(xhr.responseText); // Display any error from PHP
            }
        } else {
            alert("Signup failed. Please try again.");
        }
    };

    const data = `name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}&confirmPassword=${encodeURIComponent(confirmPassword)}`;
    xhr.send(data);
});
