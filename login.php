<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Login - NTU-EAT</title>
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
      <a href="order_status.php">Order Status</a>
      <a href="http://localhost:5173/" target="_blank">Smart Recommendations</a>
      <a href="profile.php">Profile</a>
      <a href="rider.php">Join as a Rider</a>
      <a href="admin.php">Admin</a>
    </nav>
  </header>

  
  <main class="container" style="display:flex;justify-content:center;align-items:center;min-height:70vh;">
    <form method="POST" action="user_login.php" style="background:#fff;padding:36px 32px;border-radius:16px;box-shadow:0 8px 32px rgba(35,78,82,0.10);min-width:340px;max-width:400px;width:100%;" autocomplete="off">
      <h2 style="color:var(--coral);margin-bottom:18px;">Login</h2>

      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required>
      </div>

      <div class="form-row">
        <label for="password">Password</label>
        <input id="password" name="password" type="password" required minlength="8">
      </div>

      <button class="btn" type="submit" style="width:100%;margin-top:16px;">Login</button>

      <div style="margin-top:18px;text-align:center;font-size:0.95em;">
        Don't have an account? <a href="signup.html" style="color:var(--coral);text-decoration:underline;">Sign Up</a>
      </div>

      <?php if(isset($_GET['error'])): ?>
      <div style="color:#d33;margin-top:10px;text-align:center;font-weight:500;">
        <?php echo htmlspecialchars($_GET['error']); ?>
      </div>
      <?php endif; ?>
    </form>
  </main>

  <footer class="site-footer">
    <p>&copy; NTU-EAT</p>
  </footer>
</body>
</html>
