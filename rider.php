<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Join as a Rider - NTU-EAT</title>
  <link rel="stylesheet" href="css/style.css">
</head>

<body>
  <!-- Header -->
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
      <a href="rider.php" class="active">Join as a Rider</a>
      <a href="admin.php">Admin</a>
      
    </nav>
  </header>

  <!-- Main Content -->
  <main class="container" style="display:flex;justify-content:center;align-items:center;min-height:70vh;">
    <form method="POST" action="rider_submit.php"
          style="background:#fff;padding:36px 32px;border-radius:16px;box-shadow:0 8px 32px rgba(35,78,82,0.10);min-width:340px;max-width:600px;width:100%;"
          autocomplete="off">

      <h2 style="color:var(--coral);margin-bottom:18px;text-align:center;">Join as a Rider</h2>
      <p style="text-align:center;color:var(--muted);margin-bottom:20px;">
        Interested in becoming part of NTU-EAT's delivery team? Fill in your details below to submit your interest.
      </p>

      <?php if(isset($_GET['success'])): ?>
      <div style="background:#d4edda;border:1px solid #c3e6cb;color:#155724;padding:12px;border-radius:8px;margin-bottom:16px;text-align:center;">
        Thank you! Your rider application has been submitted successfully.
      </div>
      <?php endif; ?>

      <?php if(isset($_GET['error'])): ?>
      <div style="background:#f8d7da;border:1px solid #f5c6cb;color:#721c24;padding:12px;border-radius:8px;margin-bottom:16px;text-align:center;">
        <?php echo htmlspecialchars($_GET['error']); ?>
      </div>
      <?php endif; ?>

      <div class="form-row">
        <label for="name">Full Name</label>
        <input id="name" name="name" required>
      </div>

      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required>
      </div>

      <div class="form-row">
        <label for="phone">Phone Number</label>
        <input id="phone" name="phone" type="tel" pattern="[0-9]{8,15}" required placeholder="e.g. 91234567">
      </div>

      <div class="form-row">
        <label for="vehicle">Vehicle Type</label>
        <select id="vehicle" name="vehicle" required>
          <option value="">-- Select Vehicle Type --</option>
          <option>Bicycle</option>
          <option>Motorbike</option>
          <option>Car</option>
          <option>Others</option>
        </select>
      </div>

      <div class="form-row">
        <label for="message">Why do you want to join?</label>
        <textarea id="message" name="message" rows="4" placeholder="Write a short message..." required></textarea>
      </div>

      <button class="btn" type="submit" style="width:100%;margin-top:10px;">Submit Application</button>
    </form>
  </main>

  <footer class="site-footer">
    <p>&copy; NTU-EAT</p>
  </footer>
</body>
</html>
