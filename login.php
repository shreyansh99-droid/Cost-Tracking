<?php
$conn = new mysqli("localhost", "root", "", "expense_tracker");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get user input
$inputEmail = $_POST['email'];
$inputPassword = $_POST['password'];

// Fetch hashed password from DB
$stmt = $conn->prepare("SELECT password FROM users WHERE email = ?");
$stmt->bind_param("s", $inputEmail);
$stmt->execute();
$stmt->bind_result($hashedPasswordFromDB);
$stmt->fetch();
$stmt->close();

// Check if password is correct
if (password_verify($inputPassword, $hashedPasswordFromDB)) {
    // Success
    header("Location: 2.php");
    exit();
} else {
    echo "Invalid login credentials.";
}
?>
