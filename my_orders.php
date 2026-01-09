<?php
require_once __DIR__ . '/db_connect.php';
if (!isset($_SESSION['user_id'])) json_out(['error'=>'Not logged in'], 401);
$uid = (int)$_SESSION['user_id'];

$rows = [];
$stmt = $conn->prepare('SELECT order_id,order_status,total_price,order_date FROM orders WHERE user_id=? ORDER BY order_date DESC');
$stmt->bind_param('i', $uid);
$stmt->execute();
$res = $stmt->get_result();
while ($r = $res->fetch_assoc()) $rows[] = $r;
$stmt->close();

json_out(['ok'=>true,'orders'=>$rows]);
