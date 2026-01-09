<?php
// db_connect.php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
header('Cache-Control: no-store');

$conn = new mysqli('localhost','root','','ntu_eat'); 
$conn->set_charset('utf8mb4');

if (session_status() === PHP_SESSION_NONE) session_start();

function json_out($arr, int $code = 200){
  http_response_code($code);
  header('Content-Type: application/json');
  echo json_encode($arr);
  exit;
}

