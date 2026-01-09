<?php
require_once __DIR__ . '/db_connect.php';
session_start();
session_unset();
session_destroy();

// Redirect user to login page
header("Location: login.php");
exit;


