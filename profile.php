<?php
session_start();
require_once 'db_connect.php';

// Redirect if user not logged in
if (!isset($_SESSION['user_id'])) {
  header("Location: login.php");
  exit();
}

// Handle updates
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $name = trim($_POST['name'] ?? '');
  $gender = trim($_POST['gender'] ?? '');
  $dob = trim($_POST['dob'] ?? '');
  $food_pref = trim($_POST['food_pref'] ?? '');
  $allergies = trim($_POST['allergies'] ?? '');

  $stmt = $conn->prepare("UPDATE users SET name=?, gender=?, dob=?, food_pref=?, allergies=? WHERE user_id=?");
  $stmt->bind_param("sssssi", $name, $gender, $dob, $food_pref, $allergies, $_SESSION['user_id']);
  $stmt->execute();
  $stmt->close();

  $_SESSION['user_name'] = $name;
  $msg = "Profile updated successfully!";
}

// Fetch current user info
$stmt = $conn->prepare("SELECT name, email, gender, dob, food_pref, allergies FROM users WHERE user_id=?");
$stmt->bind_param("i", $_SESSION['user_id']);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
$stmt->close();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Profile - NTU-EAT</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="site-header">
  <div class="brand">
    <img src="assets/NTU-EAT LOGO.png" alt="NTU-EAT LOGO" class="logo">
    <h1>NTU-EAT</h1>
    <p class="tag">Fresh • Fast • Flavours</p>
  </div>
  <nav class="nav">
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="order.html">Place Order</a>
    <a href="status.html">Order Status</a>
    <a href="smart-recommendations/dist/index.html" target="_blank">Smart Recommendations</a>
    <a href="profile.php" class="active">Profile</a>
    <a href="rider.html">Join as a Rider</a>
    <a href="admin.php">Admin</a>
  </nav>
</header>

<main class="container" style="display:flex;justify-content:center;align-items:center;min-height:70vh;">
  <form method="POST" style="background:#fff;padding:36px 32px;border-radius:16px;box-shadow:0 8px 32px rgba(35,78,82,0.10);min-width:340px;max-width:420px;width:100%;" autocomplete="off">
    <h2 style="color:var(--coral);margin-bottom:18px;">My Profile</h2>

    <?php if (!empty($msg)) echo "<p style='color:green;font-weight:600;text-align:center;'>$msg</p>"; ?>

    <div class="form-row">
      <label for="name">Full Name</label>
      <input id="name" name="name" value="<?php echo htmlspecialchars($user['name'] ?? ''); ?>" required>
    </div>

    <div class="form-row">
      <label for="email">Email</label>
      <input id="email" name="email" value="<?php echo htmlspecialchars($user['email'] ?? ''); ?>" readonly style="background:#f5f5f5;">
    </div>

    <div class="form-row">
      <label for="gender">Gender</label>
      <select id="gender" name="gender" required>
        <option value="">-- Select Gender --</option>
        <option value="Male" <?php if(($user['gender']??'')==='Male') echo 'selected'; ?>>Male</option>
        <option value="Female" <?php if(($user['gender']??'')==='Female') echo 'selected'; ?>>Female</option>
        <option value="Other" <?php if(($user['gender']??'')==='Other') echo 'selected'; ?>>Other</option>
      </select>
    </div>

    <div class="form-row">
      <label for="dob">Date of Birth</label>
      <input id="dob" name="dob" type="date" value="<?php echo htmlspecialchars($user['dob'] ?? ''); ?>">
    </div>

    <div class="form-row">
      <label for="food_pref">Food Preference</label>
      <select id="food_pref" name="food_pref">
        <option value="">-- Select --</option>
        <option value="Halal" <?php if(($user['food_pref']??'')==='Halal') echo 'selected'; ?>>Halal</option>
        <option value="Vegetarian" <?php if(($user['food_pref']??'')==='Vegetarian') echo 'selected'; ?>>Vegetarian</option>
        <option value="Non-Vegetarian" <?php if(($user['food_pref']??'')==='Non-Vegetarian') echo 'selected'; ?>>Non-Vegetarian</option>
        <option value="Others" <?php if(($user['food_pref']??'')==='Others') echo 'selected'; ?>>Others</option>
      </select>
    </div>

    <div class="form-row">
      <label for="allergies">Allergies (if any)</label>
      <input id="allergies" name="allergies" placeholder="e.g., Peanuts, Dairy" value="<?php echo htmlspecialchars($user['allergies'] ?? ''); ?>">
    </div>

    <button class="btn" type="submit" style="width:100%;margin-top:16px;">Save Changes</button>

    <div style="margin-top:18px;text-align:center;font-size:0.95em;">
      <a href="logout.php" style="color:var(--coral);text-decoration:underline;">Logout</a>
    </div>
  </form>
</main>

<footer class="site-footer">
  <p>&copy; NTU-EAT</p>
</footer>
</body>
</html>
