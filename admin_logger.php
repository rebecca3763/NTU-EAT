<?php


require_once __DIR__ . '/db_connect.php';

/**
 * Log an admin action to the database
 * @param string $action - Description of the action performed
 * @param int|null $admin_id - Admin user ID (from session)
 * @param string|null $admin_email - Admin email (fallback identifier)
 * @param bool $include_metadata - Whether to include IP and user agent
 */
function logAdminAction($action, $admin_id = null, $admin_email = null, $include_metadata = true) {
    global $conn;
    
    // Get admin info from session if not provided
    if ($admin_id === null) {
        $admin_id = $_SESSION['user_id'] ?? null;
    }
    if ($admin_email === null) {
        $admin_email = $_SESSION['email'] ?? 'Unknown Admin';
    }
    
    // Get metadata if requested
    $ip_address = null;
    $user_agent = null;
    if ($include_metadata) {
        $ip_address = $_SERVER['REMOTE_ADDR'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? null;
        $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? null;
    }
    
    try {
        // Check if metadata columns exist
        $metadata_exists = false;
        $check_columns = $conn->query("SHOW COLUMNS FROM admin_logs LIKE 'ip_address'");
        if ($check_columns && $check_columns->num_rows > 0) {
            $metadata_exists = true;
        }
        
        if ($admin_id && $metadata_exists) {
            $log_stmt = $conn->prepare("INSERT INTO admin_logs (admin_id, action, ip_address, user_agent) VALUES (?, ?, ?, ?)");
            $log_stmt->bind_param('isss', $admin_id, $action, $ip_address, $user_agent);
        } else if ($admin_id) {
            $log_stmt = $conn->prepare("INSERT INTO admin_logs (admin_id, action) VALUES (?, ?)");
            $log_stmt->bind_param('is', $admin_id, $action);
        } else if ($metadata_exists) {
            // Fallback logging without admin_id
            $action_with_email = "[$admin_email] $action";
            $log_stmt = $conn->prepare("INSERT INTO admin_logs (admin_id, action, ip_address, user_agent) VALUES (NULL, ?, ?, ?)");
            $log_stmt->bind_param('sss', $action_with_email, $ip_address, $user_agent);
        } else {
            // Basic fallback
            $action_with_email = "[$admin_email] $action";
            $log_stmt = $conn->prepare("INSERT INTO admin_logs (admin_id, action) VALUES (NULL, ?)");
            $log_stmt->bind_param('s', $action_with_email);
        }
        
        $log_stmt->execute();
        $log_stmt->close();
        return true;
    } catch (Exception $e) {
        error_log("Admin logging failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Get recent admin logs
 * @param int $limit - Number of logs to retrieve
 * @return array - Array of log entries
 */
function getAdminLogs($limit = 20) {
    global $conn;
    
    $sql = "
    SELECT 
      al.log_id,
      al.action,
      al.timestamp,
      u.name AS admin_name,
      u.email AS admin_email
    FROM admin_logs al
    LEFT JOIN users u ON u.user_id = al.admin_id
    ORDER BY al.timestamp DESC
    LIMIT ?;
    ";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('i', $limit);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $logs = [];
    while ($row = $result->fetch_assoc()) {
        $logs[] = $row;
    }
    
    $stmt->close();
    return $logs;
}

/*Log specific admin actions with predefined formats*/
class AdminActions {
    public static function orderStatusUpdate($order_id, $old_status, $new_status) {
        logAdminAction("Updated Order #$order_id status from '$old_status' to '$new_status'");
    }
    
    public static function dashboardAccess() {
        logAdminAction("Accessed Admin Dashboard");
    }
    
    public static function analyticsAccess() {
        logAdminAction("Accessed Analytics Dashboard");
    }
    
    public static function userManagement($action, $user_email) {
        logAdminAction("User Management: $action for user $user_email");
    }
    
    public static function systemConfig($setting, $value) {
        logAdminAction("System Configuration: Changed $setting to $value");
    }
    
    public static function dataExport($type) {
        logAdminAction("Data Export: Exported $type data");
    }
}
?>
