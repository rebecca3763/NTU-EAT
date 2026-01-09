<?php
require_once __DIR__ . '/db_connect.php';

// Collect and validate fields
$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$vehicle = trim($_POST['vehicle'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($name==='' || $email==='' || $phone==='' || $vehicle==='' || $message==='') {
  header('Location: rider.php?error=' . urlencode('Please fill in all fields.'));
  exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  header('Location: rider.php?error=' . urlencode('Invalid email address.'));
  exit;
}

if (!preg_match('/^[0-9]{8,15}$/', $phone)) {
  header('Location: rider.php?error=' . urlencode('Phone number must be 8–15 digits.'));
  exit;
}

// Insert into DB
$stmt = $conn->prepare("INSERT INTO rider_applications (name, email, phone, vehicle, message) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param('sssss', $name, $email, $phone, $vehicle, $message);
$ok = $stmt->execute();

if ($ok) {
  header('Location: rider.php?success=1');
  exit;
} else {
  header('Location: rider.php?error=' . urlencode('Database error: '.$conn->error));
  exit;
}

$stmt->close();
$conn->close();
?>
