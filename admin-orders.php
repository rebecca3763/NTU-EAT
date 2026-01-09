<?php
session_start();
require_once 'db_connect.php';

if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit();
}

// Handle stage advancement
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['advance_order'])) {
    $orderID = $_POST['order_id'];
    $currentStatus = $_POST['current_status'];
    
    $statusMap = [
        'Pending' => 'Preparing',
        'Preparing' => 'Out for Delivery',
        'Out for Delivery' => 'Completed'
    ];
    
    if (isset($statusMap[$currentStatus])) {
        $newStatus = $statusMap[$currentStatus];
        $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE id = ?");
        $stmt->bind_param("ss", $newStatus, $orderID);
        $stmt->execute();
    }
    
    header('Location: admin-orders.php');
    exit();
}

// Fetch all orders from database
$result = $conn->query("SELECT * FROM orders ORDER BY order_date DESC");
$orders = $result->fetch_all(MYSQLI_ASSOC);
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>NTU-EAT Admin - Order Management</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <?php include 'admin_nav.php'; ?>

  <main class="container">
    <h2>Order Management</h2>
    
    <div style="background:#fff;border-radius:16px;padding:32px;margin-top:32px;box-shadow:0 4px 16px rgba(0,0,0,0.1);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
        <h3 style="color:var(--teal);margin:0;">Active Orders</h3>
        <a href="admin-orders.php" class="btn" style="padding:8px 16px;text-decoration:none;">🔄 Refresh</a>
      </div>
      
      <?php if (empty($orders)): ?>
        <div style="text-align:center;padding:40px;color:var(--muted);">
          <p style="font-size:1.2em;margin-bottom:8px;">📦 No orders yet</p>
          <p>Orders will appear here once customers place them.</p>
        </div>
      <?php else: ?>
        <div style="display:flex;flex-direction:column;gap:20px;">
          <?php foreach ($orders as $order): 
            $isCompleted = strtolower($order['status']) === 'completed';
            $isCancelled = strtolower($order['status']) === 'cancelled';
            
            // Map status to stage number
            $stageMap = ['pending' => 1, 'preparing' => 2, 'out for delivery' => 3, 'completed' => 4];
            $currentStage = $stageMap[strtolower($order['status'])] ?? 1;
            $stageNames = ['Order Confirmed', 'Order in Kitchen', 'Out for Delivery', 'Order Delivered'];
          ?>
          <div style="border:2px solid <?php echo $isCompleted ? '#2ecc71' : ($isCancelled ? '#e74c3c' : 'var(--teal)'); ?>;border-radius:12px;padding:24px;background:<?php echo $isCompleted ? '#f0fff4' : ($isCancelled ? '#fee' : '#fff'); ?>;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
              <div>
                <h4 style="color:var(--teal);margin-bottom:4px;">Order #<?php echo htmlspecialchars($order['id']); ?></h4>
                <p style="color:var(--muted);font-size:0.9em;"><?php echo date('M d, Y g:i A', strtotime($order['order_date'])); ?></p>
              </div>
              <span style="background:<?php echo $isCompleted ? '#2ecc71' : ($isCancelled ? '#e74c3c' : 'var(--coral)'); ?>;color:#fff;padding:6px 16px;border-radius:20px;font-size:0.85em;font-weight:600;">
                <?php echo $isCompleted ? '✓ COMPLETED' : ($isCancelled ? '❌ CANCELLED' : 'ACTIVE'); ?>
              </span>
            </div>
            
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;background:var(--bg);padding:16px;border-radius:8px;">
              <div style="grid-column:1/-1;">
                <p style="color:var(--muted);font-size:0.85em;margin-bottom:4px;">Items</p>
                <p style="font-weight:600;"><?php echo htmlspecialchars($order['items'] ?? 'N/A'); ?></p>
              </div>
              <div>
                <p style="color:var(--muted);font-size:0.85em;margin-bottom:4px;">Total Amount</p>
                <p style="font-weight:600;color:var(--teal);">$<?php echo number_format($order['total'], 2); ?></p>
              </div>
              <div>
                <p style="color:var(--muted);font-size:0.85em;margin-bottom:4px;">Status</p>
                <p style="font-weight:600;"><?php echo htmlspecialchars($order['status']); ?></p>
              </div>
            </div>
            
            <?php if (!$isCancelled): ?>
            <div style="margin-bottom:20px;">
              <p style="color:var(--muted);font-size:0.85em;margin-bottom:12px;">Current Stage:</p>
              <div style="display:flex;gap:8px;align-items:center;">
                <?php foreach ($stageNames as $idx => $stageName): 
                  $stageNum = $idx + 1;
                  $isActive = $stageNum <= $currentStage;
                ?>
                <div style="flex:1;padding:12px;text-align:center;border-radius:8px;background:<?php echo $isActive ? 'var(--teal)' : '#e0e0e0'; ?>;color:<?php echo $isActive ? '#fff' : 'var(--muted)'; ?>;font-size:0.85em;font-weight:<?php echo $stageNum === $currentStage ? '700' : '500'; ?>;">
                  <?php echo $stageName; ?>
                </div>
                <?php endforeach; ?>
              </div>
            </div>
            
            <?php if (!$isCompleted): ?>
              <div style="display:flex;gap:12px;">
                <?php if ($currentStage < 4): ?>
                  <form method="POST" action="admin-orders.php" style="flex:1;">
                    <input type="hidden" name="order_id" value="<?php echo htmlspecialchars($order['id']); ?>">
                    <input type="hidden" name="current_status" value="<?php echo htmlspecialchars($order['status']); ?>">
                    <button type="submit" name="advance_order" class="btn" style="width:100%;">
                      ➡️ Move to: <?php echo $stageNames[$currentStage] ?? 'Next Stage'; ?>
                    </button>
                  </form>
                <?php endif; ?>
                <a href="order_status.php?order_id=<?php echo urlencode($order['id']); ?>" target="_blank" class="btn" style="flex:1;background:transparent;border:2px solid var(--teal);color:var(--teal);text-decoration:none;text-align:center;">
                  👁️ View Details
                </a>
              </div>
            <?php endif; ?>
            <?php endif; ?>
          </div>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>
    </div>
  </main>

  <footer class="site-footer">
    <p>&copy; NTU-EAT</p>
  </footer>
</body>
</html>