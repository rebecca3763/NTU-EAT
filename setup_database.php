<?php
// Create ntu_eat database and import all schemas
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "Starting NTU-EAT database setup...\n\n";

// Connect to MySQL without selecting a database
$conn = new mysqli('localhost', 'root', '');

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error . "\n");
}

echo "Connected to MySQL server successfully.\n";

// Create database if it doesn't exist
$sql = "CREATE DATABASE IF NOT EXISTS ntu_eat CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci";
if ($conn->query($sql)) {
    echo "✓ Database 'ntu_eat' created or already exists.\n";
} else {
    die("Error creating database: " . $conn->error . "\n");
}

// Select the database
$conn->select_db('ntu_eat');
echo "✓ Connected to ntu_eat database.\n\n";

// Import main schema first
echo "Importing main NTU-EAT schema...\n";
$mainSchemaFile = '/Users/shanmathi/Downloads/NTU-EAT/sql/ntu_eat_schema.sql';
if (file_exists($mainSchemaFile)) {
    $sql = file_get_contents($mainSchemaFile);
    if ($conn->multi_query($sql)) {
        do {
            if ($result = $conn->store_result()) {
                $result->free();
            }
        } while ($conn->next_result());
    }
    echo "✓ Main schema imported.\n";
} else {
    echo "⚠ Main schema file not found at $mainSchemaFile\n";
}

// Import init data
echo "Importing initial data...\n";
$initFile = '/Users/shanmathi/Downloads/NTU-EAT/sql/ntu_eat_init.sql';
if (file_exists($initFile)) {
    $sql = file_get_contents($initFile);
    if ($conn->multi_query($sql)) {
        do {
            if ($result = $conn->store_result()) {
                $result->free();
            }
        } while ($conn->next_result());
    }
    echo "✓ Initial data imported.\n";
} else {
    echo "⚠ Init file not found at $initFile\n";
}

// Clear any remaining results
while ($conn->next_result()) {;}

echo "\nImporting recommendation schema...\n";

// Read the recommendation SQL file
$recSchemaFile = '/Users/shanmathi/Downloads/recommendation-system/sql/recommendation_schema.sql';
$sql = file_get_contents($recSchemaFile);

if ($sql === false) {
    die("Error: Could not read SQL file at $recSchemaFile\n");
}

// Remove USE database statement
$sql = preg_replace('/USE\s+ntu_eat\s*;/i', '', $sql);

// Split into statements and execute
$statements = explode(';', $sql);
$successCount = 0;
$errorCount = 0;

foreach ($statements as $statement) {
    $statement = trim($statement);
    
    // Skip empty statements and pure comments
    if (empty($statement) || substr($statement, 0, 2) === '--') {
        continue;
    }
    
    try {
        if ($conn->query($statement)) {
            $successCount++;
            echo ".";
        } else {
            // Only count as error if it's not a "already exists" type warning
            if (stripos($conn->error, 'already exists') === false && !empty($conn->error)) {
                $errorCount++;
                echo "\n⚠ Warning: " . $conn->error . "\n";
            }
        }
    } catch (Exception $e) {
        $errorCount++;
        echo "\n⚠ Exception: " . $e->getMessage() . "\n";
    }
}

echo "\n\n===========================================\n";
echo "Database Setup Complete!\n";
echo "===========================================\n";
echo "Successful operations: $successCount\n";
echo "Warnings/Errors: $errorCount\n\n";

echo "Verifying recommendation system tables...\n";

// Verify key tables
$tables = [
    'users',
    'menu_items',
    'orders',
    'user_preferences',
    'menu_item_details',
    'order_analytics',
    'order_feedback',
    'item_feedback',
    'user_recommendations',
    'item_popularity_metrics',
    'user_interactions',
    'user_similarity',
    'ml_model_metadata'
];

echo "\nTable Status:\n";
foreach ($tables as $table) {
    $result = $conn->query("SHOW TABLES LIKE '$table'");
    if ($result && $result->num_rows > 0) {
        // Get row count
        $countResult = $conn->query("SELECT COUNT(*) as cnt FROM `$table`");
        $count = $countResult->fetch_assoc()['cnt'];
        echo "✓ $table (rows: $count)\n";
    } else {
        echo " $table NOT found\n";
    }
}

$conn->close();
echo "\n✓ Database setup complete!\n";
?>
