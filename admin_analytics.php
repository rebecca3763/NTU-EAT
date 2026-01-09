<?php
session_start();
if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit();
}

require_once __DIR__ . '/db_connect.php';
require_once __DIR__ . '/admin_logger.php';


if (isset($_GET['action']) && $_GET['action'] === 'get_live_stats') {
    header('Content-Type: application/json');
    
    $stats = [
        'pending_orders' => $conn->query("SELECT COUNT(*) as count FROM orders WHERE order_status = 'Pending'")->fetch_assoc()['count'] ?? 0,
        'preparing_orders' => $conn->query("SELECT COUNT(*) as count FROM orders WHERE order_status = 'Preparing'")->fetch_assoc()['count'] ?? 0,
        'out_for_delivery' => $conn->query("SELECT COUNT(*) as count FROM orders WHERE order_status = 'Out for Delivery'")->fetch_assoc()['count'] ?? 0,
        'completed_today' => $conn->query("SELECT COUNT(*) as count FROM orders WHERE order_status = 'Completed' AND DATE(order_date) = CURDATE()")->fetch_assoc()['count'] ?? 0
    ];
    
    echo json_encode($stats);
    exit();
}

// Log analytics access
AdminActions::analyticsAccess();

// DB
$whichDb = $conn->query("SELECT DATABASE() AS db")->fetch_assoc()['db'] ?? '?';

// Fetch all analytics data server-side
try {
    // 1. Weekly Revenue Trends (Last 8 weeks)
    $revenueQuery = "
        SELECT 
            YEAR(order_date) as year,
            WEEK(order_date) as week,
            DATE_SUB(order_date, INTERVAL WEEKDAY(order_date) DAY) as week_start,
            SUM(total_price) as revenue,
            COUNT(*) as order_count
        FROM orders 
        WHERE order_date >= DATE_SUB(NOW(), INTERVAL 8 WEEK)
            AND order_status IN ('Completed', 'Ready', 'Out for Delivery')
        GROUP BY YEAR(order_date), WEEK(order_date)
        ORDER BY year DESC, week DESC
        LIMIT 8
    ";
    
    $revenueResult = $conn->query($revenueQuery);
    $weeklyRevenue = ['labels' => [], 'data' => []];
    $totalRevenue = 0;
    
    while ($row = $revenueResult->fetch_assoc()) {
        $weekStart = date('M j', strtotime($row['week_start']));
        array_unshift($weeklyRevenue['labels'], $weekStart);
        array_unshift($weeklyRevenue['data'], (float)$row['revenue']);
        $totalRevenue += (float)$row['revenue'];
    }
    
    // 2. Top 3 Popular Items (by quantity sold)
    $popularQuery = "
        SELECT 
            oi.item_name as name,
            SUM(oi.quantity) as total_sold,
            SUM(oi.subtotal) as total_revenue
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.order_id
        WHERE o.order_status IN ('Completed', 'Ready', 'Out for Delivery')
            AND o.order_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
        GROUP BY oi.item_name
        ORDER BY total_sold DESC
        LIMIT 3
    ";
    
    $popularResult = $conn->query($popularQuery);
    $popularItems = ['labels' => [], 'data' => []];
    $topItemSales = 0;
    $totalItemsSold = 0;
    
    while ($row = $popularResult->fetch_assoc()) {
        $popularItems['labels'][] = $row['name'];
        $popularItems['data'][] = (int)$row['total_sold'];
        if ($topItemSales == 0) $topItemSales = (int)$row['total_sold'];
        $totalItemsSold += (int)$row['total_sold'];
    }
    
    // 3. Weekly Order Volume (Last 8 weeks)
    $ordersQuery = "
        SELECT 
            YEAR(order_date) as year,
            WEEK(order_date) as week,
            DATE_SUB(order_date, INTERVAL WEEKDAY(order_date) DAY) as week_start,
            COUNT(*) as order_count
        FROM orders 
        WHERE order_date >= DATE_SUB(NOW(), INTERVAL 8 WEEK)
        GROUP BY YEAR(order_date), WEEK(order_date)
        ORDER BY year DESC, week DESC
        LIMIT 8
    ";
    
    $ordersResult = $conn->query($ordersQuery);
    $weeklyOrders = ['labels' => [], 'data' => []];
    $totalOrders = 0;
    
    while ($row = $ordersResult->fetch_assoc()) {
        $weekStart = date('M j', strtotime($row['week_start']));
        array_unshift($weeklyOrders['labels'], $weekStart);
        array_unshift($weeklyOrders['data'], (int)$row['order_count']);
        $totalOrders += (int)$row['order_count'];
    }
    
    // 4. Revenue Performance Analysis (Daily Revenue Trends)
    $revenuePerformanceQuery = "
        SELECT 
            DATE(order_date) as order_day,
            SUM(total_price) as daily_revenue,
            COUNT(*) as daily_orders,
            ROUND(AVG(total_price), 2) as avg_order_value
        FROM orders 
        WHERE order_date >= DATE_SUB(NOW(), INTERVAL 14 DAY)
            AND order_status IN ('Completed', 'Ready', 'Out for Delivery')
        GROUP BY DATE(order_date)
        ORDER BY order_day DESC
        LIMIT 7
    ";
    
    $performanceResult = $conn->query($revenuePerformanceQuery);
    $revenuePerformance = ['labels' => [], 'data' => []];
    $avgOrderValue = 0;
    $totalDailyRevenue = 0;
    $peakDayRevenue = 0;
    
    while ($row = $performanceResult->fetch_assoc()) {
        $dayLabel = date('M j', strtotime($row['order_day']));
        array_unshift($revenuePerformance['labels'], $dayLabel);
        array_unshift($revenuePerformance['data'], (float)$row['daily_revenue']);
        $totalDailyRevenue += (float)$row['daily_revenue'];
        if ((float)$row['daily_revenue'] > $peakDayRevenue) {
            $peakDayRevenue = (float)$row['daily_revenue'];
        }
        if ($avgOrderValue == 0) $avgOrderValue = (float)$row['avg_order_value'];
    }
    
    // Calculate metrics
    $avgWeeklyRevenue = count($weeklyRevenue['data']) > 0 ? $totalRevenue / count($weeklyRevenue['data']) : 0;
    $avgWeeklyOrders = count($weeklyOrders['data']) > 0 ? $totalOrders / count($weeklyOrders['data']) : 0;
    $avgDailyRevenue = count($revenuePerformance['data']) > 0 ? $totalDailyRevenue / count($revenuePerformance['data']) : 0;
    
    // If no data available, provide sample data structure
    if (empty($weeklyRevenue['data'])) {
        $weeklyRevenue = [
            'labels' => ['Oct 7', 'Oct 14', 'Oct 21', 'Oct 28', 'Nov 4'],
            'data' => [0, 0, 0, 0, 0]
        ];
    }
    
    if (empty($popularItems['data'])) {
        $popularItems = [
            'labels' => ['No data yet'],
            'data' => [0]
        ];
    }
    
    if (empty($weeklyOrders['data'])) {
        $weeklyOrders = [
            'labels' => ['Oct 7', 'Oct 14', 'Oct 21', 'Oct 28', 'Nov 4'],
            'data' => [0, 0, 0, 0, 0]
        ];
    }
    
    if (empty($revenuePerformance['data'])) {
        $revenuePerformance = [
            'labels' => ['Oct 26', 'Oct 27', 'Oct 28', 'Oct 29', 'Oct 30', 'Oct 31', 'Nov 1'],
            'data' => [0, 0, 0, 0, 0, 0, 0]
        ];
    }

} catch (Exception $e) {
    // Set default empty data on error
    $weeklyRevenue = ['labels' => ['No data'], 'data' => [0]];
    $popularItems = ['labels' => ['No data'], 'data' => [0]];
    $weeklyOrders = ['labels' => ['No data'], 'data' => [0]];
    $revenuePerformance = ['labels' => ['No data'], 'data' => [0]];
    $totalRevenue = $avgWeeklyRevenue = $topItemSales = $totalItemsSold = 0;
    $totalOrders = $avgWeeklyOrders = $avgOrderValue = $peakDayRevenue = $avgDailyRevenue = 0;
}
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Analytics Dashboard — NTU-EAT</title>
  <link rel="stylesheet" href="css/style.css">
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    .analytics-container {
      max-width: 1400px;
      margin: 48px auto;
      padding: 0 32px;
    }
    
    .analytics-header {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .analytics-header h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--primary-green);
      margin-bottom: 16px;
      letter-spacing: -0.5px;
    }
    
    .analytics-header p {
      color: var(--text-muted);
      font-size: 16px;
    }
    
    .analytics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(550px, 1fr));
      gap: 48px;
      margin-bottom: 64px;
      padding: 0 16px;
    }
    
    .analytics-card {
      background: var(--white);
      border: 2px solid var(--border-color);
      border-radius: 16px;
      padding: 32px;
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
      height: 450px;
      display: flex;
      flex-direction: column;
      margin: 16px 0;
    }
    
    .analytics-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
      border-color: var(--primary-green);
    }
    
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--light-bg);
    }
    
    .card-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--primary-green);
      margin: 0;
    }
    
    .card-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: 700;
    }
    
    .icon-revenue {
      background: rgba(255, 140, 66, 0.1);
      color: var(--primary-orange);
    }
    
    .icon-popular {
      background: rgba(45, 106, 79, 0.1);
      color: var(--primary-green);
    }
    
    .icon-orders {
      background: rgba(255, 140, 66, 0.15);
      color: var(--accent-orange);
    }
    
    .icon-growth {
      background: rgba(45, 106, 79, 0.15);
      color: var(--dark-green);
    }
    
    .chart-container {
      flex: 1;
      position: relative;
      min-height: 280px;
    }
    
    .metric-summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      padding: 16px;
      background: var(--light-bg);
      border-radius: 12px;
    }
    
    .metric-item {
      text-align: center;
    }
    
    .metric-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--primary-green);
      margin: 0;
    }
    
    .metric-label {
      font-size: 13px;
      color: var(--text-muted);
      margin: 4px 0 0;
      font-weight: 500;
    }
    
    .loading-spinner {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 280px;
      color: var(--text-muted);
    }
    
    .back-nav {
      margin-bottom: 24px;
    }
    
    .back-nav a {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--primary-green);
      text-decoration: none;
      font-weight: 600;
      transition: var(--transition);
    }
    
    .back-nav a:hover {
      color: var(--primary-orange);
    }
    
    @media (max-width: 768px) {
      .analytics-grid {
        grid-template-columns: 1fr;
        gap: 24px;
      }
      
      .analytics-card {
        height: auto;
        min-height: 350px;
      }
      
      .analytics-container {
        padding: 0 16px;
      }
      
      .card-header {
        flex-direction: column;
        gap: 12px;
        text-align: center;
      }
      
      .metric-summary {
        flex-direction: column;
        gap: 16px;
      }
    }
  </style>
</head>
<body>
<header class="site-header">
  <div class="brand">
    <img src="assets/NTU-EAT LOGO.png" class="logo" alt="">
    <h1>Analytics Dashboard</h1>
  </div>
  <nav class="nav">
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="order.html">Place Order</a>
    <a href="status.html">Order Status</a>
    <a href="profile.php">Profile</a>
    <a href="rider.html">Join as a Rider</a>
    <a href="admin.php">Admin</a>
    <a href="admin_analytics.php" class="active">Analytics</a>
    <span style="margin-left:20px;color:#fff;background:#e74c3c;padding:4px 10px;border-radius:12px;font-size:0.85em;">Admin Mode</span>
  </nav>
</header>

<main class="analytics-container">
  <div class="back-nav">
    <a href="admin.php">← Back to Admin Dashboard</a>
    <span style="margin-left: 20px;">
      <a href="logout.php" style="color: var(--coral); text-decoration: none;">🚪 Logout</a>
    </span>
  </div>
  
  <div class="analytics-header">
    <h2>Admin Business Analytics</h2>
    <p>Connected to: <strong><?php echo htmlspecialchars($whichDb); ?></strong> | 
       Logged in as: <strong><?php echo htmlspecialchars($_SESSION['email'] ?? 'Admin'); ?></strong></p>
  </div>

  <!-- Real-time Stats Bar -->
  <div style="background: linear-gradient(135deg, var(--primary-green), var(--primary-orange)); border-radius: 16px; padding: 24px; margin-bottom: 32px; color: white;">
    <h3 style="margin: 0 0 16px 0; text-align: center;">🔄 Live Order Status</h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 16px; text-align: center;">
      <div>
        <div id="pending-count" style="font-size: 28px; font-weight: 700;">-</div>
        <div style="font-size: 14px; opacity: 0.9;">Pending</div>
      </div>
      <div>
        <div id="preparing-count" style="font-size: 28px; font-weight: 700;">-</div>
        <div style="font-size: 14px; opacity: 0.9;">Preparing</div>
      </div>
      <div>
        <div id="delivery-count" style="font-size: 28px; font-weight: 700;">-</div>
        <div style="font-size: 14px; opacity: 0.9;">Out for Delivery</div>
      </div>
      <div>
        <div id="completed-count" style="font-size: 28px; font-weight: 700;">-</div>
        <div style="font-size: 14px; opacity: 0.9;">Completed Today</div>
      </div>
    </div>
    <div style="text-align: center; margin-top: 12px; font-size: 12px; opacity: 0.8;">
      Last updated: <span id="last-updated">Loading...</span>
    </div>
  </div>

  <div class="analytics-grid">
    <!-- Revenue Chart -->
    <div class="analytics-card">
      <div class="card-header">
        <h3 class="card-title">Weekly Revenue Trends</h3>
        <div class="card-icon icon-revenue">$</div>
      </div>
      <div class="chart-container">
        <canvas id="revenueChart"></canvas>
      </div>
      <div class="metric-summary">
        <div class="metric-item">
          <div class="metric-value">$<?php echo number_format($totalRevenue, 2); ?></div>
          <div class="metric-label">Total Revenue</div>
        </div>
        <div class="metric-item">
          <div class="metric-value">$<?php echo number_format($avgWeeklyRevenue, 2); ?></div>
          <div class="metric-label">Weekly Average</div>
        </div>
      </div>
    </div>

    <!-- Popular Items Chart -->
    <div class="analytics-card">
      <div class="card-header">
        <h3 class="card-title">Top 3 Popular Items</h3>
        <div class="card-icon icon-popular">★</div>
      </div>
      <div class="chart-container">
        <canvas id="popularItemsChart"></canvas>
      </div>
      <div class="metric-summary">
        <div class="metric-item">
          <div class="metric-value"><?php echo number_format($topItemSales); ?></div>
          <div class="metric-label">Top Item Sales</div>
        </div>
        <div class="metric-item">
          <div class="metric-value"><?php echo number_format($totalItemsSold); ?></div>
          <div class="metric-label">Total Items Sold</div>
        </div>
      </div>
    </div>

    <!-- Delivery Orders Chart -->
    <div class="analytics-card">
      <div class="card-header">
        <h3 class="card-title">Weekly Order Volume</h3>
        <div class="card-icon icon-orders">📦</div>
      </div>
      <div class="chart-container">
        <canvas id="ordersChart"></canvas>
      </div>
      <div class="metric-summary">
        <div class="metric-item">
          <div class="metric-value"><?php echo number_format($totalOrders); ?></div>
          <div class="metric-label">Total Orders</div>
        </div>
        <div class="metric-item">
          <div class="metric-value"><?php echo number_format($avgWeeklyOrders); ?></div>
          <div class="metric-label">Weekly Average</div>
        </div>
      </div>
    </div>

    <!-- Revenue Performance Analysis -->
    <div class="analytics-card">
      <div class="card-header">
        <h3 class="card-title">Daily Revenue Performance</h3>
        <div class="card-icon icon-growth">�</div>
      </div>
      <div class="chart-container">
        <canvas id="performanceChart"></canvas>
      </div>
      <div class="metric-summary">
        <div class="metric-item">
          <div class="metric-value">$<?php echo number_format($peakDayRevenue, 2); ?></div>
          <div class="metric-label">Peak Day Revenue</div>
        </div>
        <div class="metric-item">
          <div class="metric-value">$<?php echo number_format($avgOrderValue, 2); ?></div>
          <div class="metric-label">Avg Order Value</div>
        </div>
      </div>
    </div>
  </div>
</main>

<script>
// Chart.js configuration with NTU-EAT theme colors
const chartColors = {
  primary: '#2D6A4F',
  secondary: '#FF8C42', 
  light: '#40916C',
  accent: '#FF7F32',
  muted: '#6C757D',
  background: '#F8F9FA'
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: chartColors.primary,
        font: { weight: '600' }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(45, 106, 79, 0.1)' },
      ticks: { color: chartColors.muted }
    },
    x: {
      grid: { color: 'rgba(45, 106, 79, 0.1)' },
      ticks: { color: chartColors.muted }
    }
  }
};

// PHP data converted to JavaScript
const analyticsData = {
  weeklyRevenue: {
    labels: <?php echo json_encode($weeklyRevenue['labels']); ?>,
    data: <?php echo json_encode($weeklyRevenue['data']); ?>
  },
  popularItems: {
    labels: <?php echo json_encode($popularItems['labels']); ?>,
    data: <?php echo json_encode($popularItems['data']); ?>
  },
  weeklyOrders: {
    labels: <?php echo json_encode($weeklyOrders['labels']); ?>,
    data: <?php echo json_encode($weeklyOrders['data']); ?>
  },
  revenuePerformance: {
    labels: <?php echo json_encode($revenuePerformance['labels']); ?>,
    data: <?php echo json_encode($revenuePerformance['data']); ?>
  }
};

// Initialize charts when page loads
document.addEventListener('DOMContentLoaded', function() {
  // Load live stats immediately and set up auto-refresh
  updateLiveStats();
  setInterval(updateLiveStats, 30000); // Update every 30 seconds
  
  // Revenue Chart
  const revenueCtx = document.getElementById('revenueChart').getContext('2d');
  new Chart(revenueCtx, {
    type: 'line',
    data: {
      labels: analyticsData.weeklyRevenue.labels,
      datasets: [{
        label: 'Weekly Revenue ($)',
        data: analyticsData.weeklyRevenue.data,
        borderColor: chartColors.secondary,
        backgroundColor: chartColors.secondary + '20',
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    },
    options: chartOptions
  });

  // Popular Items Chart
  const popularCtx = document.getElementById('popularItemsChart').getContext('2d');
  new Chart(popularCtx, {
    type: 'doughnut',
    data: {
      labels: analyticsData.popularItems.labels,
      datasets: [{
        data: analyticsData.popularItems.data,
        backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.light],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: chartColors.primary,
            font: { weight: '600' },
            padding: 20
          }
        }
      }
    }
  });

  // Orders Chart
  const ordersCtx = document.getElementById('ordersChart').getContext('2d');
  new Chart(ordersCtx, {
    type: 'bar',
    data: {
      labels: analyticsData.weeklyOrders.labels,
      datasets: [{
        label: 'Orders Count',
        data: analyticsData.weeklyOrders.data,
        backgroundColor: chartColors.primary,
        borderColor: chartColors.primary,
        borderWidth: 1,
        borderRadius: 8
      }]
    },
    options: chartOptions
  });

  // Revenue Performance Chart
  const performanceCtx = document.getElementById('performanceChart').getContext('2d');
  new Chart(performanceCtx, {
    type: 'bar',
    data: {
      labels: analyticsData.revenuePerformance.labels,
      datasets: [{
        label: 'Daily Revenue ($)',
        data: analyticsData.revenuePerformance.data,
        backgroundColor: chartColors.secondary,
        borderColor: chartColors.accent,
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      ...chartOptions,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255, 140, 66, 0.1)' },
          ticks: { 
            color: chartColors.muted,
            callback: function(value) {
              return '$' + value.toFixed(2);
            }
          }
        },
        x: {
          grid: { color: 'rgba(255, 140, 66, 0.1)' },
          ticks: { color: chartColors.muted }
        }
      }
    }
  });
});

// Function to update live stats
async function updateLiveStats() {
  try {
    const response = await fetch('admin_analytics.php?action=get_live_stats');
    const stats = await response.json();
    
    document.getElementById('pending-count').textContent = stats.pending_orders;
    document.getElementById('preparing-count').textContent = stats.preparing_orders;
    document.getElementById('delivery-count').textContent = stats.out_for_delivery;
    document.getElementById('completed-count').textContent = stats.completed_today;
    
    const now = new Date();
    document.getElementById('last-updated').textContent = now.toLocaleTimeString();
  } catch (error) {
    console.error('Error updating live stats:', error);
    document.getElementById('last-updated').textContent = 'Update failed';
  }
}
</script>
</body>
</html>