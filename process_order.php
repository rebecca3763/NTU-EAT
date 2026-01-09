<?php
session_start();
require_once __DIR__ . '/db_connect.php';

// Require login before placing order
if (!isset($_SESSION['user_id'])) {
  header('Location: login.php?error=' . urlencode('You must be logged in to place an order.'));
  exit;
}

// Accept traditional POST form data
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  header('Location: order.html');
  exit;
}

// Extract fields from POST
$email    = trim($_POST['email'] ?? '');
$address  = trim($_POST['address'] ?? '');
$delivery = ($_POST['delivery_option'] ?? 'standard') === 'priority' ? 'priority' : 'standard';
$payment  = trim($_POST['payment_method'] ?? 'cash');
$itemCount = (int)($_POST['cart_item_count'] ?? 0);

if ($email === '' || $address === '') {
  header('Location: order.html');
  exit;
}

// Read cart items from individual POST fields
$items = [];
for ($i = 0; $i < $itemCount; $i++) {
  $name = trim($_POST["cart_item_name_$i"] ?? '');
  $qty = (int)($_POST["cart_item_qty_$i"] ?? 0);
  if ($name !== '' && $qty > 0) {
    $items[] = ['name' => $name, 'quantity' => $qty];
  }
}

if (count($items) === 0) {
  header('Location: order.html');
  exit;
}

// Load menu from JS file and parse without JSON
$menuJs = file_get_contents(__DIR__ . '/menu.js');
if (!$menuJs) {
  header('Location: order.html');
  exit;
}

// Build menu lookup by parsing JS file line by line (no JSON)
$byName = [];
$lines_arr = explode("\n", $menuJs);
$currentItem = [];

foreach ($lines_arr as $line) {
  $line = trim($line);
  
  // Extract name
  if (preg_match('/"name":\s*"([^"]+)"/', $line, $m)) {
    $currentItem['name'] = $m[1];
  }
  // Extract price
  if (preg_match('/"price":\s*([\d.]+)/', $line, $m)) {
    $currentItem['price'] = (float)$m[1];
  }
  
  // When we hit closing brace and have both name and price, save it
  if ($line === '},' || $line === '}') {
    if (isset($currentItem['name']) && isset($currentItem['price'])) {
      $byName[mb_strtolower(trim($currentItem['name']))] = $currentItem;
    }
    $currentItem = [];
  }
}


// Validate and compute totals
$lines = [];
$subtotal = 0.0;
foreach ($items as $line) {
  $qty = max(1, (int)($line['quantity'] ?? 0));
  $name = trim($line['name'] ?? '');
  
  // Look up price from menu
  $key = mb_strtolower($name);
  $found = $byName[$key] ?? null;
  
  if (!$found) {
    header('Location: order.html');
    exit;
  }

  $unit = (float)$found['price'];
  $rowTotal = $unit * $qty;
  $subtotal += $rowTotal;

  $lines[] = [
    'item_name'  => $found['name'],
    'unit_price' => $unit,
    'quantity'   => $qty,
    'subtotal'   => $rowTotal,
  ];
}

$deliveryFee = $delivery === 'priority' ? 2.00 : 0.00;
$total = $subtotal + $deliveryFee;

// Write to DB
$conn->begin_transaction();
try {
  $user_id = (int)$_SESSION['user_id'];

  $insOrder = $conn->prepare("
    INSERT INTO orders (user_id, email, total_price, order_status, order_date, payment_method)
    VALUES (?, ?, ?, 'Pending', NOW(), ?)
  ");
  $insOrder->bind_param('isds', $user_id, $email, $total, $payment);
  $insOrder->execute();
  $order_id = $insOrder->insert_id;
  $insOrder->close();

  $insItem = $conn->prepare("
    INSERT INTO order_items (order_id, item_id, item_name, quantity, unit_price, subtotal)
    VALUES (?, NULL, ?, ?, ?, ?)
  ");
  foreach ($lines as $L) {
    $nm  = $L['item_name'];
    $qty = $L['quantity'];
    $u   = $L['unit_price'];
    $sub = $L['subtotal'];
    $insItem->bind_param('isidd', $order_id, $nm, $qty, $u, $sub);
    $insItem->execute();
  }
  $insItem->close();

  $conn->commit();

  // Build items list as simple string (no JSON): "name1:qty1:price1,name2:qty2:price2"
  $itemsStr = [];
  foreach ($lines as $L) {
    $itemsStr[] = urlencode($L['item_name']) . ':' . $L['quantity'] . ':' . $L['subtotal'];
  }
  $itemsList = implode(',', $itemsStr);

  // Redirect to order page with success message and order data for email
  $params = http_build_query([
    'order_id' => $order_id,
    'success' => 1,
    'email' => 1,
    'email_addr' => $email,
    'address' => $address,
    'delivery' => $delivery,
    'payment' => $payment,
    'items_list' => $itemsList,
    'subtotal' => $subtotal,
    'delivery_fee' => $deliveryFee,
    'total' => $total
  ]);
  
  header('Location: order.html?' . $params);
  exit;

} catch (Throwable $e) {
  $conn->rollback();
  header('Location: order.html?error=' . urlencode('Order failed: ' . $e->getMessage()));
  exit;
}
?>
