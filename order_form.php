<?php
session_start();
require_once 'db_connect.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

// Handle form submission
$order_message = '';
$order_error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['confirm_email'] ?? '');
    $address = trim($_POST['confirm_address'] ?? '');
    $delivery = ($_POST['delivery_option'] ?? 'standard') === 'priority' ? 'priority' : 'standard';
    $payment = trim($_POST['payment_option'] ?? 'cash');
    
    if (empty($email) || empty($address)) {
        $order_error = 'Please fill in all required fields';
    } else {
        // Get cart items from session instead of localStorage
        $cart_items = $_SESSION['cart_items'] ?? [];
        
        if (empty($cart_items)) {
            $order_error = 'Your cart is empty';
        } else {
            $conn->begin_transaction();
            try {
                // Calculate totals
                $subtotal = 0;
                foreach ($cart_items as $item) {
                    $subtotal += $item['price'] * $item['quantity'];
                }
                
                $delivery_fee = ($delivery === 'priority') ? 2.00 : 0;
                $total = $subtotal + $delivery_fee;
                
                // Insert order
                $stmt = $conn->prepare("INSERT INTO orders (user_id, email, total_price, order_status, order_date, payment_method) VALUES (?, ?, ?, 'Pending', NOW(), ?)");
                $stmt->bind_param('isds', $_SESSION['user_id'], $email, $total, $payment);
                $stmt->execute();
                $order_id = $stmt->insert_id;
                
                // Insert order items
                $stmt = $conn->prepare("INSERT INTO order_items (order_id, item_name, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?)");
                foreach ($cart_items as $item) {
                    $item_subtotal = $item['price'] * $item['quantity'];
                    $stmt->bind_param('isidi', $order_id, $item['name'], $item['quantity'], $item['price'], $item_subtotal);
                    $stmt->execute();
                }
                
                $conn->commit();
                
                // Clear cart
                unset($_SESSION['cart_items']);
                
                $order_message = "Order placed successfully! Your order ID is: NTU-$order_id";
                
            } catch (Exception $e) {
                $conn->rollback();
                $order_error = 'Failed to place order. Please try again.';
            }
        }
    }
}

// Get cart items from session
$cart_items = $_SESSION['cart_items'] ?? [];
$subtotal = 0;
foreach ($cart_items as $item) {
    $subtotal += $item['price'] * $item['quantity'];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>NTU-EAT Catering - Order Online</title>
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
            <a href="menu.php">Menu</a>
            <a href="order_form.php" class="active">Place Order</a>
            <a href="status.html">Order Status</a>
            <a href="profile.php">Profile</a>
            <a href="rider.html">Join as a Rider</a>
            <a href="admin.php">Admin</a>
        </nav>
    </header>

    <main class="container">
        <h2>Confirm your order details</h2>
        
        <?php if ($order_message): ?>
            <div style="background:#d4edda;color:#155724;padding:15px;border-radius:4px;margin:20px 0;">
                <?php echo htmlspecialchars($order_message); ?>
            </div>
        <?php endif; ?>
        
        <?php if ($order_error): ?>
            <div style="background:#f8d7da;color:#721c24;padding:15px;border-radius:4px;margin:20px 0;">
                <?php echo htmlspecialchars($order_error); ?>
            </div>
        <?php endif; ?>

        <?php if (!empty($cart_items)): ?>
            <div class="order-items-section">
                <h3>Your Order Items</h3>
                <table class="menu-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($cart_items as $item): ?>
                            <tr>
                                <td><?php echo htmlspecialchars($item['name']); ?></td>
                                <td><?php echo (int)$item['quantity']; ?></td>
                                <td>$<?php echo number_format($item['price'], 2); ?></td>
                                <td>$<?php echo number_format($item['price'] * $item['quantity'], 2); ?></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
                
                <div class="order-summary">
                    <p>Subtotal: $<?php echo number_format($subtotal, 2); ?></p>
                </div>
            </div>

            <form method="post" action="order_form.php" style="max-width:600px;margin:32px auto;">
                <table class="menu-table">
                    <tbody>
                        <tr>
                            <th>Email</th>
                            <td>
                                <input type="email" name="confirm_email" required 
                                       value="<?php echo htmlspecialchars($_SESSION['user_email'] ?? ''); ?>"
                                       style="width:100%">
                            </td>
                        </tr>
                        <tr>
                            <th>Address</th>
                            <td>
                                <input type="text" name="confirm_address" required style="width:100%">
                            </td>
                        </tr>
                        <tr>
                            <th>Delivery Option</th>
                            <td>
                                <label>
                                    <input type="radio" name="delivery_option" value="standard" checked> 
                                    Standard Delivery
                                </label><br>
                                <label>
                                    <input type="radio" name="delivery_option" value="priority"> 
                                    Priority Delivery (+$2.00)
                                </label>
                            </td>
                        </tr>
                        <tr>
                            <th>Payment Method</th>
                            <td>
                                <label>
                                    <input type="radio" name="payment_option" value="cash" checked> 
                                    Cash on Delivery
                                </label><br>
                                <label>
                                    <input type="radio" name="payment_option" value="paynow"> 
                                    PayNow
                                </label>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div style="text-align:center;margin-top:24px;">
                    <button type="submit" class="btn">Place Order</button>
                </div>
            </form>
        <?php else: ?>
            <div style="text-align:center;padding:40px;">
                <p>🛒 Your cart is empty</p>
                <a href="menu.php" class="btn">Browse Menu</a>
            </div>
        <?php endif; ?>
    </main>

    <footer class="site-footer">
        <p>&copy; NTU-EAT</p>
    </footer>
</body>
</html>