<?php
session_start();
if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    // if not admin, redirect to login
    header('Location: login.php');
    exit();
}

require_once __DIR__ . '/db_connect.php';
require_once __DIR__ . '/admin_logger.php';

// Log admin dashboard access
AdminActions::dashboardAccess();

// DB
$whichDb = $conn->query("SELECT DATABASE() AS db")->fetch_assoc()['db'] ?? '?';

$sql = "
SELECT
  o.order_id,
  o.order_status,
  o.total_price,
  o.order_date,
  u.name  AS cust_name,
  u.email AS cust_email,
  COALESCE(
    GROUP_CONCAT(CONCAT(oi.quantity,'× ',oi.item_name) ORDER BY oi.item_name SEPARATOR ', '),
    '-'
  ) AS menu_items
FROM orders o
LEFT JOIN users u        ON u.user_id   = o.user_id
LEFT JOIN order_items oi ON oi.order_id = o.order_id
GROUP BY o.order_id
ORDER BY o.order_date DESC
LIMIT 100;
";
$res = $conn->query($sql);

// Get recent admin logs
$log_res = $conn->query("
SELECT 
  al.log_id,
  al.action,
  al.timestamp,
  u.name AS admin_name,
  u.email AS admin_email
FROM admin_logs al
LEFT JOIN users u ON u.user_id = al.admin_id
ORDER BY al.timestamp DESC
LIMIT 20;
");

function statusOptions($current){
  // Define valid transitions for each status
  $validTransitions = [
    'Pending' => ['Pending', 'Preparing', 'Cancelled'],
    'Preparing' => ['Preparing', 'Out for Delivery', 'Cancelled'],
    'Out for Delivery' => ['Out for Delivery', 'Completed'],
    'Completed' => ['Completed'], // Cannot change completed orders
    'Cancelled' => ['Cancelled']  // Cannot change cancelled orders
  ];
  
  $allowedStatuses = $validTransitions[$current] ?? ['Pending','Preparing','Out for Delivery','Completed','Cancelled'];
  
  $out = '';
  foreach ($allowedStatuses as $s){
    $sel = ($s===$current) ? ' selected' : '';
    $out .= "<option value=\"{$s}\"{$sel}>{$s}</option>";
  }
  return $out;
}
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Admin — NTU-EAT</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="site-header">
  <div class="brand">
    <img src="assets/NTU-EAT LOGO.png" class="logo" alt="">
    <h1>Admin Dashboard</h1>
  </div>
  <nav class="nav">
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="order.html">Place Order</a>
    <a href="status.html">Order Status</a>
    <a href="profile.php">Profile</a>
    <a href="rider.html">Join as a Rider</a>
    <a href="admin.php" class="active">Admin</a>
    <a href="admin_analytics.php">Analytics</a>
  
    <span style="margin-left:20px;color:#fff;background:#e74c3c;padding:4px 10px;border-radius:12px;font-size:0.85em;">Admin Mode</span>
  </nav>
</header>

<main class="container">
  <?php if (isset($_GET['error'])): ?>
    <div style="background:#f8d7da;color:#721c24;padding:15px;border-radius:8px;margin:20px 0;border:1px solid #f5c6cb;">
      <strong>Error:</strong> <?php echo htmlspecialchars($_GET['error']); ?>
    </div>
  <?php endif; ?>
  
  <?php if (isset($_GET['success'])): ?>
    <div style="background:#d4edda;color:#155724;padding:15px;border-radius:8px;margin:20px 0;border:1px solid #c3e6cb;">
      <strong>Success:</strong> <?php echo htmlspecialchars($_GET['success']); ?>
    </div>
  <?php endif; ?>
  
  <p style="color:#888;margin:8px 0;">Connected DB:
    <strong><?php echo htmlspecialchars($whichDb); ?></strong>
  </p>
  <h2>Recent Orders</h2>
  
  <!-- Quick Analytics Summary -->
  <div style="background:#f8f9fa;border-radius:12px;padding:20px;margin-bottom:30px;border:2px solid var(--teal);">
    <h3 style="color:var(--teal);margin-bottom:15px;">📊 Quick Analytics Overview</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px;margin-bottom:15px;">
      <?php
      // Quick analytics queries
      $today_orders = $conn->query("SELECT COUNT(*) as count FROM orders WHERE DATE(order_date) = CURDATE()")->fetch_assoc()['count'] ?? 0;
      $today_revenue = $conn->query("SELECT SUM(total_price) as total FROM orders WHERE DATE(order_date) = CURDATE() AND order_status IN ('Completed','Ready','Out for Delivery')")->fetch_assoc()['total'] ?? 0;
      $pending_orders = $conn->query("SELECT COUNT(*) as count FROM orders WHERE order_status = 'Pending'")->fetch_assoc()['count'] ?? 0;
      $week_orders = $conn->query("SELECT COUNT(*) as count FROM orders WHERE order_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)")->fetch_assoc()['count'] ?? 0;
      ?>
      <div style="text-align:center;">
        <div style="font-size:24px;font-weight:700;color:var(--coral);"><?php echo $today_orders; ?></div>
        <div style="font-size:12px;color:#666;">Today's Orders</div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:24px;font-weight:700;color:var(--teal);">$<?php echo number_format($today_revenue, 2); ?></div>
        <div style="font-size:12px;color:#666;">Today's Revenue</div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:24px;font-weight:700;color:var(--primary-orange);"><?php echo $pending_orders; ?></div>
        <div style="font-size:12px;color:#666;">Pending Orders</div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:24px;font-weight:700;color:var(--primary-green);"><?php echo $week_orders; ?></div>
        <div style="font-size:12px;color:#666;">This Week</div>
      </div>
    </div>
    <div style="text-align:center;">
      <a href="admin_analytics.php" class="btn" style="background:var(--teal);color:white;text-decoration:none;padding:8px 16px;border-radius:6px;">📊 View Full Analytics Dashboard</a>
    </div>
  </div>

  <table class="menu-table">
    <thead>
      <tr>
        <th>ID</th><th>Name</th><th>Email</th><th>Items</th>
        <th>Status</th><th>Total</th><th>When</th><th>Update</th>
      </tr>
    </thead>
    <tbody>
      <?php if ($res->num_rows === 0){ ?>
        <tr><td colspan="8">No orders yet.</td></tr>
      <?php } else { while($row = $res->fetch_assoc()){ ?>
        <tr>
          <td><?php echo (int)$row['order_id']; ?></td>
          <td><?php echo htmlspecialchars($row['cust_name'] ?? '-'); ?></td>
          <td><?php echo htmlspecialchars($row['cust_email'] ?? '-'); ?></td>
          <td><?php echo htmlspecialchars($row['menu_items'] ?? '-'); ?></td>
          <td><?php echo htmlspecialchars($row['order_status'] ?? '-'); ?></td>
          <td><?php echo '$'.number_format((float)($row['total_price']??0),2); ?></td>
          <td><?php echo htmlspecialchars($row['order_date'] ?? '-'); ?></td>
          <td>
            <form method="post" action="admin_update_status.php" style="display:inline">
              <input type="hidden" name="order_id" value="<?php echo (int)$row['order_id']; ?>">
              <select name="status"><?php echo statusOptions($row['order_status']??''); ?></select>
              <button class="btn" type="submit">Update</button>
            </form>
          </td>
        </tr>
      <?php } } ?>
    </tbody>
  </table>

  <!-- Admin Logs Section -->
  <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 40px; margin-bottom: 20px;">
    <h2>Recent Admin Activity</h2>
    <a href="admin_analytics.php" style="color: var(--teal); text-decoration: none; font-weight: 600;">📊 View Analytics →</a>
  </div>
  <table class="menu-table">
    <thead>
      <tr>
        <th>Log ID</th>
        <th>Admin</th>
        <th>Action</th>
        <th>Timestamp</th>
      </tr>
    </thead>
    <tbody>
      <?php if ($log_res->num_rows === 0){ ?>
        <tr><td colspan="4">No admin activity logged yet.</td></tr>
      <?php } else { while($log_row = $log_res->fetch_assoc()){ ?>
        <tr>
          <td><?php echo (int)$log_row['log_id']; ?></td>
          <td><?php echo htmlspecialchars($log_row['admin_name'] ? $log_row['admin_name'] . ' (' . $log_row['admin_email'] . ')' : 'System'); ?></td>
          <td><?php echo htmlspecialchars($log_row['action'] ?? '-'); ?></td>
          <td><?php echo htmlspecialchars($log_row['timestamp'] ?? '-'); ?></td>
        </tr>
      <?php } } ?>
    </tbody>
  </table>
</main>
</body>
</html>
