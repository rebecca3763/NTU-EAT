<?php
session_start();
require_once "db_connect.php";
$order = null;
$error = null;
if ($_SERVER["REQUEST_METHOD"] === "POST" || isset($_GET["order_id"])) {
    $orderID = trim($_POST["order_id"] ?? $_GET["order_id"] ?? "");
    if ($orderID) {
        // Remove NTU- prefix if present
        $orderID = str_replace('NTU-', '', $orderID);
        
        try {
            // Get order with items joined
            $stmt = $conn->prepare("
                SELECT 
                    o.order_id,
                    o.order_date,
                    o.total_price,
                    o.order_status,
                    GROUP_CONCAT(
                        CONCAT(oi.item_name, '|', oi.quantity, '|', oi.unit_price)
                        SEPARATOR ';;'
                    ) as items_data
                FROM orders o
                LEFT JOIN order_items oi ON o.order_id = oi.order_id
                WHERE o.order_id = ?
                GROUP BY o.order_id
            ");
            $stmt->bind_param("i", $orderID);
            $stmt->execute();
            $result = $stmt->get_result();
            if ($result->num_rows > 0) {
                $row = $result->fetch_assoc();
                
                // Parse items data
                $items = [];
                if ($row['items_data']) {
                    foreach (explode(';;', $row['items_data']) as $item_str) {
                        list($name, $qty, $price) = explode('|', $item_str);
                        $items[] = [
                            'name' => $name,
                            'quantity' => $qty,
                            'price' => $price
                        ];
                    }
                }
                
                $order = [
                    'id' => 'NTU-' . $row['order_id'],
                    'order_date' => $row['order_date'],
                    'total' => $row['total_price'],
                    'status' => $row['order_status'],
                    'items' => $items
                ];
            } else {
                $error = "No order found with ID: NTU-$orderID";
            }
        } catch (Exception $e) {
            $error = "Error: " . $e->getMessage();
        }
    }
}
function getStageNumber($status) {
    switch (strtolower($status ?? "")) {
        case "pending": return 1;
        case "preparing": return 2;
        case "out for delivery": return 3;
        case "completed": return 4;
        case "cancelled": return 0;
        default: return 1;
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Order Status - NTU-EAT</title>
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
      <a href="order_status.php" class="active">Order Status</a>
      <a href="http://localhost:5173/" target="_blank">Smart Recommendations</a>
      <a href="profile.php">Profile</a>
      <a href="rider.php">Join as a Rider</a>
      <a href="admin.php">Admin</a>
    </nav>
  </header>

  <main class="container">
    <h2>Track Your Order</h2>
    
    <div style="max-width:600px;margin:32px auto;background:#fff;padding:32px;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,0.1);">
      <form method="POST" action="order_status.php">
        <div class="form-row">
          <label for="order_id">Enter Order ID</label>
          <input 
            type="text" 
            id="order_id"
            name="order_id" 
            placeholder="e.g., NTU-48"
            value="<?php echo htmlspecialchars($_POST['order_id'] ?? $_GET['order_id'] ?? ''); ?>"
            required
          >
        </div>
        <button class="btn" type="submit" style="width:100%;margin-top:16px;">Track Order</button>
      </form>
    </div>

            <?php if ($error): ?>
                <div style="background:#fee;border:1px solid #d33;color:#d33;padding:16px;border-radius:8px;margin:24px auto;max-width:600px;text-align:center;">
                    <p><?php echo htmlspecialchars($error); ?></p>
                </div>
            <?php endif; ?>

            <?php if ($order): ?>
                <div style="max-width:500px;margin:32px auto;background:#fff;padding:40px;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,0.1);text-align:center;">
                    <h2 style="color:var(--teal);margin-bottom:8px;">Order ID: <?php echo htmlspecialchars($order['id']); ?></h2>
                    <p style="color:#666;font-size:0.9em;margin-bottom:32px;">Placed on <?php echo htmlspecialchars($order['order_date']); ?></p>
                    
                    <h3 style="color:var(--teal);margin-bottom:24px;">Order Status</h3>
                    
                    <?php 
                    $currentStage = getStageNumber($order['status']);
                    $stages = [
                        1 => ['name' => 'Order Confirmed', 'desc' => 'Your order has been confirmed and received', 'icon' => '✓'],
                        2 => ['name' => 'Order in Kitchen', 'desc' => 'Your meal is being prepared', 'icon' => '👨‍🍳'],
                        3 => ['name' => 'Out for Delivery', 'desc' => 'Your order is on the way', 'icon' => '🚚'],
                        4 => ['name' => 'Order Delivered', 'desc' => 'Your order has been delivered. Enjoy!', 'icon' => '📦']
                    ];
                    ?>
                    
                    <div style="position:relative;padding:20px 0;">
                        <?php foreach ($stages as $stageNum => $stage): 
                            $isActive = $stageNum <= $currentStage;
                            $isCurrent = $stageNum == $currentStage;
                        ?>
                            <div style="display:flex;align-items:flex-start;margin-bottom:<?php echo $stageNum < 4 ? '40px' : '0'; ?>;position:relative;">
                                <!-- Icon circle -->
                                <div style="width:50px;height:50px;border-radius:50%;background:<?php echo $isActive ? '#4CAF50' : '#ddd'; ?>;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;position:relative;z-index:2;">
                                    <?php echo $stage['icon']; ?>
                                </div>
                                
                                <!-- Vertical line connector -->
                                <?php if ($stageNum < 4): ?>
                                    <div style="position:absolute;left:24px;top:50px;width:2px;height:40px;background:<?php echo $stageNum < $currentStage ? '#4CAF50' : '#ddd'; ?>;z-index:1;"></div>
                                <?php endif; ?>
                                
                                <!-- Text content -->
                                <div style="margin-left:20px;text-align:left;flex:1;">
                                    <h4 style="margin:0 0 4px 0;color:<?php echo $isActive ? '#333' : '#999'; ?>;font-size:1.1em;">
                                        <?php echo $stage['name']; ?>
                                        <?php if ($isCurrent): ?>
                                            <span style="background:#FF8C42;color:#fff;padding:2px 8px;border-radius:12px;font-size:0.7em;margin-left:8px;">CURRENT STAGE</span>
                                        <?php endif; ?>
                                    </h4>
                                    <p style="margin:0;color:<?php echo $isActive ? '#666' : '#ccc'; ?>;font-size:0.9em;"><?php echo $stage['desc']; ?></p>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>

                    <form method="POST" action="order_status.php" style="margin-top:32px;">
                        <input type="hidden" name="order_id" value="<?php echo htmlspecialchars($order['id']); ?>">
                        <button class="btn" type="submit" style="width:100%;background:#FF8C42;border:none;">Refresh Status</button>
                    </form>
                </div>
            <?php endif; ?>
  </main>

  <footer class="site-footer">
    <p>&copy; NTU-EAT</p>
  </footer>
</body>
</html>
