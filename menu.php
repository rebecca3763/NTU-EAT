<?php
require_once __DIR__ . '/db_connect.php';

try {
  $rows = [];
  $res = $conn->query("SELECT item_id,name,category,price,is_available FROM menu_items ORDER BY category,name");
  while ($r = $res->fetch_assoc()) $rows[] = $r;


  $byCat = [];
  foreach ($rows as $r) {
    $byCat[$r['category']][] = $r;
  }

  json_out(['ok'=>true,'categories'=>$byCat,'flat'=>$rows]);
} catch (Throwable $e) {
  json_out(['error'=>'Failed to load menu'], 500);
}
