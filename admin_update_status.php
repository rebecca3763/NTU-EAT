<?php
session_start();
require_once __DIR__ . '/db_connect.php';
require_once __DIR__ . '/admin_logger.php';

$order_id = (int)($_POST['order_id'] ?? 0);
$status   = $_POST['status'] ?? '';

$allowed = ['Pending','Preparing','Out for Delivery','Completed','Cancelled'];
if ($order_id<=0 || !in_array($status,$allowed,true)) {
  header('Location: admin.php?error=' . urlencode('Invalid input: Please check order ID and status'));
  exit;
}

// Get current status before updating
$stmt = $conn->prepare("SELECT order_status FROM orders WHERE order_id=?");
$stmt->bind_param('i', $order_id);
$stmt->execute();
$result = $stmt->get_result();
$current_order = $result->fetch_assoc();
$old_status = $current_order['order_status'] ?? '';
$stmt->close();

// Validate status transition logic
if ($status === 'Cancelled') {
  // Orders can only be cancelled if they are Pending or Preparing
  if (!in_array($old_status, ['Pending', 'Preparing'])) {
    header('Location: admin.php?error=' . urlencode('Cannot cancel order that is already ' . $old_status));
    exit;
  }
}

// Prevent invalid status transitions
$validTransitions = [
  'Pending' => ['Preparing', 'Cancelled'],
  'Preparing' => ['Out for Delivery', 'Cancelled'],
  'Out for Delivery' => ['Completed'],
  'Completed' => [], // Cannot change completed orders
  'Cancelled' => []  // Cannot change cancelled orders
];

if (!empty($validTransitions[$old_status]) && !in_array($status, $validTransitions[$old_status])) {
  header('Location: admin.php?error=' . urlencode('Invalid status transition from ' . $old_status . ' to ' . $status));
  exit;
}

// Update order status
$stmt = $conn->prepare("UPDATE orders SET order_status=? WHERE order_id=?");
$stmt->bind_param('si', $status, $order_id);
$stmt->execute();
$stmt->close();

// Log admin action using helper function
AdminActions::orderStatusUpdate($order_id, $old_status, $status);

// Success message and redirect
header('Location: admin.php?success=' . urlencode('Order #' . $order_id . ' status updated from "' . $old_status . '" to "' . $status . '"'));
exit;
