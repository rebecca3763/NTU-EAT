<?php
session_start();
require_once 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: login.php?error=' . urlencode('Invalid request method.'));
    exit;
}

$email = trim($_POST['email'] ?? '');
$password = trim($_POST['password'] ?? '');

if ($email === '' || $password === '') {
    header('Location: login.php?error=' . urlencode('Please fill in all fields.'));
    exit;
}

try {
    // fetch the role here
    $stmt = $conn->prepare("SELECT user_id, name, email, password_hash, role FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        header('Location: login.php?error=' . urlencode('Account does not exist.'));
        exit;
    }

    $user = $result->fetch_assoc();

    if (!password_verify($password, $user['password_hash'])) {
        header('Location: login.php?error=' . urlencode('Incorrect password.'));
        exit;
    }

    //Successful login: store role in session
    $_SESSION['user_id'] = $user['user_id'];
    $_SESSION['user_name'] = $user['name'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['role'] = $user['role']; 

    // Redirect based on role
    if ($user['role'] === 'admin') {
        header('Location: admin.php');
    } else {
        header('Location: profile.php');
    }
    exit;

} catch (Exception $e) {
    header('Location: login.php?error=' . urlencode('Server error: ' . $e->getMessage()));
    exit;
}
?>
